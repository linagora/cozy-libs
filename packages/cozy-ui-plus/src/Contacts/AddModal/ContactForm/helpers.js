import get from 'lodash/get'
import isEqual from 'lodash/isEqual'
import merge from 'lodash/merge'
import uniqueId from 'lodash/uniqueId'
import { defaultCountries, parseCountry } from 'react-international-phone'

import { Association } from 'cozy-client'
import { makeDisplayName } from 'cozy-client/dist/models/contact'
import { CONTACTS_DOCTYPE } from 'cozy-client/dist/models/contact'

import contactToFormValues from './contactToFormValues'

export const getFirstValueIfArray = values => {
  return Object.keys(values).reduce((acc, key) => {
    const val = values[key]
    acc[key] = Array.isArray(val) ? val[0] : val
    return acc
  }, {})
}

/**
 * Returns true if all fields have no values
 * @param {object} values - Fields values
 * @param {import('../types').Field[]} fields - Fields configuration
 * @returns {boolean} True if all fields have no values
 */
export const hasNoValues = (values, fields) => {
  const _values = getFirstValueIfArray(values)

  return fields.every(field => !get(_values, field.name))
}

/**
 * Returns true if the input is required and the form is invalid
 * @param {boolean} required - Whether the input is required
 * @param {object} formProps - The form props
 * @returns {boolean} True if the input is required and the form is invalid
 */
export const makeIsRequiredError = (required, formProps) => {
  const { valid, submitFailed } = formProps

  return required && !valid && submitFailed
}

/**
 * Returns errors for required fields that are empty
 * @param {object} values - Fields values
 * @param {import('../types').Field[]} fields - Fields configuration
 * @param {Function} t - Translation function
 * @returns {object} Errors
 */
export const validateFields = (values, fields, t) => {
  const errors = {}
  const _values = getFirstValueIfArray(values)

  fields.forEach(field => {
    // test if required fields are empty
    if (field.required) {
      if (!get(_values, field.name)) {
        errors[field.name] =
          field.layout === 'array'
            ? [
                {
                  [field.name]: t(
                    'Contacts.AddModal.ContactForm.fields.required'
                  )
                }
              ]
            : t('Contacts.AddModal.ContactForm.fields.required')
      }
    }

    // test if validate fn on field is verified
    if (field.validate) {
      const fieldValue = _values[field.name]
      const isFieldValid = field.validate(fieldValue)

      if (!isFieldValid) {
        errors[field.name] = t('Contacts.AddModal.ContactForm.fields.not-valid')
      }
    }
  })

  return errors
}

/**
 * @param {object} [item] - Contact attribute
 * @returns {string} Stringified object
 */
export const makeItemLabel = item => {
  if (!item) return undefined

  const res =
    item.label || item.type
      ? JSON.stringify({ type: item.type, label: item.label })
      : undefined

  return res
}

/**
 *
 * @param {string} [itemLabel] - Value of the label for a contact attribute
 * @returns {{ type?: string, label?: string }}
 */
export const makeTypeAndLabel = itemLabel => {
  if (!itemLabel) {
    return { type: undefined, label: undefined }
  }

  const itemLabelObj = JSON.parse(itemLabel)

  const res = { type: itemLabelObj.type, label: itemLabelObj.label }

  return res
}

/**
 * @param {object} addressField
 * @returns {boolean} True if addressField has extended address
 */
export const hasExtendedAddress = addressField => {
  if (!addressField) return false
  const extendedAddressKeys = [
    'addresslocality',
    'addressbuilding',
    'addressstairs',
    'addressfloor',
    'addressapartment',
    'addressentrycode'
  ]
  return Object.keys(addressField).some(ext =>
    extendedAddressKeys.includes(ext)
  )
}

/**
 * Items matching the given predicate function `shouldBeHead`
 * are moved to the start of the array, preserving the order of the others.
 *
 * @param {Function} shouldBeHead - A predicate function that takes an item and returns true if it should be moved to the head of the array.
 * @returns {Function} A function that takes an array of items and returns a new array with the matching item(s) moved to the front.
 */
export const moveToHead = shouldBeHead => items =>
  items.reduce((arr, v) => (shouldBeHead(v) ? [v, ...arr] : [...arr, v]), [])

/**
 * Moves items with the `primary` property set to true to the head of the array.
 *
 * @function
 * @param {Array<Object>} items - The input array of items, each item optionally having a `primary` property.
 * @returns {Array<Object>} The reordered array with 'primary' items at the front.
 */
export const movePrimaryToHead = moveToHead(v => v?.primary)

export const createAddress = ({ address, oldContact, t }) => {
  return address
    ? address
        .filter(val => val && val.address)
        .map((addressField, index) => {
          const oldContactAddress = oldContact?.address?.[index]
          const oldContactFormValues = contactToFormValues({
            contact: oldContact,
            t
          })?.address?.[index]

          const addressHasBeenModified = !isEqual(
            addressField,
            oldContactFormValues
          )

          if (addressHasBeenModified) {
            // Use "code" instead "postcode", to be vcard 4.0 rfc 6350 compliant

            const { postcode, ...oldContactAddressCleaned } =
              oldContactAddress || {}
            return {
              // For keep other properties form connectors
              ...oldContactAddressCleaned,
              formattedAddress: addressField.address,
              number: addressField.addressnumber,
              street: addressField.addressstreet,
              code: addressField.addresscode,
              city: addressField.addresscity,
              region: addressField.addressregion,
              country: addressField.addresscountry,
              ...(hasExtendedAddress(addressField) && {
                extendedAddress: {
                  ...oldContactAddressCleaned.extendedAddress,
                  locality: addressField.addresslocality,
                  building: addressField.addressbuilding,
                  stairs: addressField.addressstairs,
                  floor: addressField.addressfloor,
                  apartment: addressField.addressapartment,
                  entrycode: addressField.addressentrycode
                }
              }),
              ...makeTypeAndLabel(addressField.addressLabel),
              primary: index === 0
            }
          }
          return oldContactAddress
        })
    : []
}

/**
 * @param {(import('../types').RelatedContact|undefined)[]} relatedContact - The related contacts array
 * @returns {Record<string, { data: { _id: string, _type: string }[] }>} - The related contacts relationships
 */
export const getRelatedContactRelationships = relatedContact => {
  if (!relatedContact) return {}

  // Tips filter Boolean to remove undefined value from array when relatedContact is empty (see contactToFormValues)
  const data = relatedContact.filter(Boolean).reduce((acc, curr) => {
    const relationType = curr.relatedContactLabel
      ? JSON.parse(curr.relatedContactLabel).type
      : 'related'

    const existingIndex = acc.findIndex(
      item => item._id === curr.relatedContactId
    )

    if (existingIndex !== -1) {
      acc[existingIndex].metadata.relationTypes = Array.from(
        new Set([...acc[existingIndex].metadata.relationTypes, relationType])
      )
    } else {
      acc.push({
        _id: curr.relatedContactId,
        _type: CONTACTS_DOCTYPE,
        metadata: {
          relationTypes: [relationType]
        }
      })
    }
    return acc
  }, [])

  // `data` can be empty, you still have to return an object to override the behavior of the cozy-client store, otherwise it will keep the old value, and without refreshing the page, the data will not be up to date in the store and therefore on the interface
  return { related: { data } }
}

/**
 * When changing the type of relationship, it must be ensured that no empty relationship remains.
 * The old and new ones are merged into `formValuesToContact`.
 *
 * @param {import('cozy-client/types/types').IOCozyContact} contact - The contact object with all relationships
 * @returns {import('cozy-client/types/types').IOCozyContact} - The contact object without the related contacts relationships
 */
export const removeRelatedContactRelationships = contact => {
  if (!contact?.relationships) return contact
  const updatedContact = merge({}, contact)

  const relationshipsWithoutRelatedContact = Object.entries(
    updatedContact.relationships
  ).reduce((acc, [relName, relValue]) => {
    if ('related' === relName) {
      acc[relName] = relValue
    }
    return acc
  }, {})

  updatedContact.relationships = relationshipsWithoutRelatedContact

  return updatedContact
}

// TODO : Update dehydrate function to HasMany class in cozy-client
/**
 * This function is used to clean the contact object from the associated data
 * cozy-client dehydrates the document before saving it (via the `HasMany` method), but by doing it manually, we ensure that all hydrated relationships in the document (and without data of course) are not saved in the `relationships` of the document, which adds unnecessary data.
 *
 * @param {import('cozy-client/types/types').IOCozyContact} contact - The contact object with associated data
 * @returns {import('cozy-client/types/types').IOCozyContact} - The contact object without associated data
 */
export const removeAsscociatedData = contact => {
  if (!contact) return {}
  return Object.entries(contact).reduce((cleanedContact, [key, value]) => {
    // Add `groups` condition to keep the old implementation functional, see below
    if (!(value instanceof Association) || key === 'groups') {
      cleanedContact[key] = value
    }
    return cleanedContact
  }, {})
}

/**
 * @param {import('cozy-client/types/types').IOCozyContact} contact
 * @returns {import('../types').RelatedContact[]}
 */
export const makeRelatedContact = contact => {
  if (
    !(contact.related instanceof Association) ||
    !contact.relationships?.related
  ) {
    return [undefined]
  }

  const relatedData = contact.related.data.reduce((acc, curr) => {
    // Use `makeDisplayName` because if the contact is newly created, it has no `displayName` attribute. (Creation of a contact when selecting a linked contact)
    acc[curr._id] = curr.displayName || makeDisplayName(curr)
    return acc
  }, {})

  const res = contact.relationships.related.data.flatMap(item => {
    return item.metadata.relationTypes.map(type => {
      return {
        relatedContactId: item._id,
        relatedContact: relatedData[item._id],
        relatedContactLabel: makeItemLabel({
          type: type === 'related' ? '' : type
        })
      }
    })
  })

  // Useful because a contact always has at least the `related` relationships (see `getRelatedContactRelationships`)
  return res.length > 0 ? res : [undefined]
}

export const addField = fields => fields.push({ fieldId: uniqueId('fieldId_') })

export const removeField = (fields, index) => {
  const isLastRemainingField = fields.length === 1

  if (isLastRemainingField) {
    fields.update(index, undefined)
  } else {
    fields.remove(index)
  }
}

/**
 *
 * @param {string} value
 * @param {Function} t
 * @returns {string}
 */
export const makeCustomLabel = (value, t) => {
  const { type, label } = JSON.parse(value)

  const isSupportedLabel = ['home', 'work'].includes(label)

  const firstString = type || ''
  const secondString =
    label && isSupportedLabel
      ? type
        ? ` (${t(
            `Contacts.AddModal.ContactForm.label.${label}`
          )})`.toLowerCase()
        : `label.${label}`
      : ''

  return firstString + secondString || null
}

/**
 *
 * @param {import('cozy-client/types/types').IOCozyContact} oldContact - Contact to be modified
 * @param {string?} value - New URI value to add to the Contact
 * @returns {{ uri: string, protocol: string, label: string, primary?: boolean }[]}
 */
export const makeImppValues = (oldContact, value) => {
  const _value = value?.trim() || ''
  const oldImppValues = oldContact?.impp

  if (_value) {
    if (!oldImppValues || oldImppValues.length === 0) {
      return [
        {
          uri: _value,
          protocol: 'matrix',
          label: 'work',
          primary: true
        }
      ]
    }

    return oldImppValues.map(el => {
      if (el.protocol === 'matrix' && el.label === 'work') {
        return { ...el, uri: _value }
      }
      return el
    })
  }

  return (
    oldImppValues
      ?.map(el => {
        if (el.protocol !== 'matrix' || el.label !== 'work') {
          return el
        }
      })
      .filter(Boolean) || []
  )
}

export const initializationFieldValues = fields => {
  const initialFieldValues = fields.reduce(
    (initialValues, { name, layout, defaultValue }) => {
      initialValues[name] = layout === 'array' ? [undefined] : defaultValue
      return initialValues
    },
    {}
  )

  return initialFieldValues
}

/**
 *
 * @param {string} name
 * @param {string} value
 * @returns {string}
 */
export const makeInitialCustomValue = (name, value) => {
  // gender input doesn't support custom label
  if (!name || !value || name === 'gender') return undefined

  const valueObj = JSON.parse(value)

  // Voluntarily before the "backwards compatibility" condition
  if (name.includes('relatedContactLabel')) {
    if (!'related' === valueObj.type) {
      return JSON.stringify({ type: valueObj.type })
    }
    return undefined
  }

  // for backwards compatiblity - historically there is only type and no label
  if (valueObj.type && !valueObj.label) {
    return JSON.stringify({ type: valueObj.type })
  }

  // for phone label
  if (name.includes('phoneLabel')) {
    // but unsupported one
    if (!['cell', 'voice', 'fax'].includes(valueObj.type)) {
      return JSON.stringify({ type: valueObj.type, label: valueObj.label })
    }

    // we don't want to create a custom label if supported
    return undefined
  }

  // at this point if label and type are both present, it's a custom label
  if (valueObj.type && valueObj.label) {
    return JSON.stringify({ type: valueObj.type, label: valueObj.label })
  }
}

/**
 * Merge custom fields and default fields
 * @param {(import('../types').Field)[]|undefined} customFields
 * @param {(import('../types').Field)[]} defaultFields
 * @returns {(import('../types').Field)[]}
 */
export const makeFields = (customFields, defaultFields) => {
  if (!customFields) {
    return defaultFields
  }

  let fields = [...defaultFields]

  customFields.forEach(customField => {
    const defaultField = fields.find(field => field.name === customField.name)

    // If isRemoved is true, remove the field from the result
    if (customField.isRemoved) {
      if (defaultField) {
        fields = fields.filter(field => field.name !== customField.name)
      }
      return
    }

    const _field = defaultField || customField

    if (defaultField) {
      Object.assign(_field, customField)
    }

    if (_field.position !== undefined) {
      if (defaultField) {
        const fieldIndex = fields.indexOf(defaultField)
        fields.splice(fieldIndex, 1)
      }
      fields.splice(_field.position, 0, _field)
    }
  })

  return fields
}

/**
 * Excludes phone numbers that consist only of a country code.
 * If the provided phone value matches only a country code (e.g., "+33"),
 * returns undefined. Otherwise, returns the phone value.
 *
 * @param {Object} val - An object containing the phone number.
 * @param {string} val.phone - The phone number string, possibly starting with "+" and a country code.
 * @returns {string|undefined} The phone number if it is not just a country code, otherwise undefined.
 */
export const excludedCountryCode = val => {
  const phoneWithoutPrefix = val.phone.split('+')[1]

  const isOnlyCountryCode = defaultCountries.some(country => {
    const { dialCode } = parseCountry(country)
    return phoneWithoutPrefix === dialCode
  })

  if (isOnlyCountryCode) return undefined

  return val.phone
}
