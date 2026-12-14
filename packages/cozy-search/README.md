# Cozy-search

### Prerequisite

1. Install `cozy-dataproxy-lib` and update `cozy-scripts` version of your app to 8.4.0.

2. Add the provider in your tree because the SearchEngine is provided by the DataProxyProvider :

```jsx
import { DataProxyProvider } from 'cozy-dataproxy-lib'

<DataProxyProvider>
  { children }
</DataProxyProvider>
```

3. Import the CSS :

```jsx
import 'cozy-search/dist/stylesheet.css'
```

4. cozy-search imports `mime`, which is ESM-only and uses ES2020 syntax: your bundler must parse ES2020 in `node_modules`, or transpile `mime` with your app code. In Jest, add `mime` to the exceptions of `transformIgnorePatterns`.

### On desktop

You can add the search bar like this :

```jsx
import React from 'react'

import { BarSearch } from 'cozy-bar'
import { AssistantDesktop } from 'cozy-search'
import useBreakpoints from 'cozy-ui/transpiled/react/providers/Breakpoints'

const AppBarSearch = () => {
  const { isMobile } = useBreakpoints()

  return (
    <BarSearch>
      {!isMobile && (
        <AssistantDesktop
          componentsProps={{ SearchBarDesktop: { size: 'small' } }}
        />
      )}
    </BarSearch>
  )
}

export default AppBarSearch
```

By default, the search uses DataProxy. To search the files with the stack, which needs `FileCollection.search` in cozy-client, set `stackSearch`:

```jsx
<AssistantDesktop searchOptions={{ stackSearch: true }} />
```

`SearchDialog` has the same option.

### On mobile

The search is a dialog. Create a route for it and open it when you want:

```jsx
<Route path="search" element={<SearchDialog />} />
```
