const url = require('url')

const core = require('mjml-core')
const validator = require('mjml-validator')

validator.registerDependencies({
  'mj-body': ['mj-footer'],
  'mj-footer': []
})

class MJFooter extends core.BodyComponent {
  displayInstance(instance) {
    if (instance) {
      const hostname = url.parse(instance).hostname
      return `
        <mj-section padding="16px 0">
          <mj-column vertical-align="middle">
            <mj-button href="${instance}" background-color="#fff" font-size="14px" color="#0a84ff" text-decoration="none" font-weight="bold" padding="0" inner-padding="4px 16px" vertical-align="middle" border-radius="16px">
              <img width="24" height="24" src="https://files.cozycloud.cc/cozy-mjml/twakelogo.png" style="vertical-align:middle;" />&nbsp;
              ${hostname}
            </mj-button>
          </mj-column>
        </mj-section>`
    }
  }

  cozySignature(locale) {
    // The default locale is 'en'
    let text = 'Twake Workplace hosts your personal cloud'
    let more = 'Hosted in France • Respectful of your privacy • Secure'
    if (locale == 'fr') {
      text = 'Twake Workplace héberge votre domicile numérique'
      more = 'Hébergé en France • Respectueux de votre vie privée • Sécurisé'
    }
    return `
      <mj-section padding="0">
        <mj-column>
          <mj-text padding="0" align="center" mj-class="highlight">${text}</mj-text>
          <mj-text align="center" font-size="14px" color="#95999d">${more}</mj-text>
        </mj-column>
      </mj-section>`
  }

  cozyHelp(locale) {
    let help = 'Help &amp; support'
    let link = 'https://twake-academy.twake.app/en/'
    if (locale == 'fr') {
      help = 'Aide et support'
      link = 'https://twake-academy.twake.app/fr/'
    }
    return `
      <mj-section padding="0">
        <mj-column>
          <mj-button href="${link}" mj-class="primary-link" font-size="12px" align="center">${help}</mj-button>
        </mj-column>
      </mj-section>`
  }

  appStores(locale) {
    let itunesLang = 'us'
    let playParams = ''
    if (locale == 'fr') {
      itunesLang = 'fr'
      playParams = '&hl=fr'
    }
    return `
      <mj-section padding-bottom="5px">
        <mj-group>
          <mj-column width="50%">
            <mj-image align="right" alt="Appstore" padding="4px" width="130px" src="https://files.cozycloud.cc/cozy-mjml/twake-appstore-${locale}.png" href="https://apps.apple.com/${itunesLang}/developer/linagora/id1110867042"></mj-image>
          </mj-column>
          <mj-column width="50%">
            <mj-image align="left" alt="Play Store" padding="4px" width="130px" src="https://files.cozycloud.cc/cozy-mjml/twake-playstore-${locale}.png" href="https://play.google.com/store/apps/dev?id=8845244706987756601${playParams}"></mj-image>
          </mj-column>
          <mj-column width="100%">
            <mj-image align="center" alt="Twake Desktop" padding="4px" width="130px" src="https://files.cozycloud.cc/cozy-mjml/twake-desktop-${locale}.png" href="https://twake.app/download/"></mj-image>
          </mj-column>
        </mj-group>
      </mj-section>`
  }

  cozyLegal(locale) {
    let text = 'Legal'
    if (locale == 'fr') {
      text = 'Mentions légales'
    }
    return `
      <mj-section padding="0">
        <mj-column>
          <mj-text align="center" font-size="12px">
            <a href="https://twake.app/en/terms-of-use/" style="color:#5d6165;">${text}</a>
          </mj-text>
        </mj-column>
      </mj-section>`
  }

  render() {
    const locale = this.getAttribute('locale')
    return this.renderMJML(
      `<mj-wrapper padding="0">
        ${this.displayInstance(this.getAttribute('instance'))}
        ${this.cozySignature(locale)}
        ${this.cozyHelp(locale)}
        ${this.appStores(locale)}
        ${this.cozyLegal(locale)}
      </mj-wrapper>`
    )
  }
}

MJFooter.endingTag = true

MJFooter.allowedAttributes = {
  locale: 'string',
  instance: 'string'
}

MJFooter.defaultAttributes = {
  locale: 'en'
}

module.exports = MJFooter
