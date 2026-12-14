---
endpoints:
  licenses_detailed_info:
    name: Bird Licenses Detailed Information
    url: /api/v1/license/detailed/info
    method: GET
    description: Retrieve a list of license details including limits and URLs to images.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
    response: A JSON structure containing detailed Canary license information.
---
# Licenses

<APIEndpoints :endpoints="$page.frontmatter.endpoints" :path="$page.regularPath">

::::: slot details

This endpoint allows you to query Canary license information for your Console.

:::::

</APIEndpoints>

## Detailed Bird License Information

<APIDetails :endpoint="$page.frontmatter.endpoints.licenses_detailed_info">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/license/detailed/info \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -G
```

:::


::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/license/detailed/info'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
}

r = requests.get(url, params=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "azurecanary_details": {},
  "canaryvm_details": {
    "canaryvm_count": 0,
    "canaryvm_version_details": [
      {
        "commit": "8a06e02",
        "link": "<unique_link>",
        "ovalink": "<unique_link>",
        "password": "<password>",
        "seedlink": "<unique_link>",
        "version": "2.2.1"
      }
    ]
  },
  "cloudcanary_details": {
    "cloudcanary_count": 0,
  },
  "containercanary_details": {
    "containercanary_count": 1, 
    "containercanary_image_details": {
      "docker": [
        {
          "arch": "amd64", 
          "namespace": "<Docker Hub namespace>",
          "pull_credentials": {
            "token": "<Docker Hub token>", 
            "username": "<Docker Hub username>"
          }, 
          "registry": "https://index.docker.io/v1/", 
          "repo": "<Docker Hub repo>", 
          "sha256": "<Container digest>", 
          "tags": [
            "<Container version>", 
            "latest"
          ], 
          "version": "<Container version>"
        }
      ]
    }
  },
  "gcpcanary_details": {},
  "hypervcanary_details": {},
  "licenses": {
    "available": 3,
    "gifted": [],
    "hardware": 1,
    "total_purchased": 5,
    "used": 2
  },
  "result": "success"
}
```
:::

:::::

</APIDetails>
