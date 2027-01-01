---
endpoints:
  list_canarytokens:
    name: List Kinds of Canarytokens
    url: /api/v1/canarytokens/list
    method: GET
    description: Lists the available Canarytokens on your Canary Console.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
    response: A JSON structure with result indicator and Canarytokens information.
  paginate:
    name: Paginate Canarytokens
    url: /api/v1/canarytokens/paginate
    method: GET
    description: Fetch a page of all your Canarytokens with a specified limit per page, as well as cursors that allow you to iterate through the remaining pages.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: flock_id
        required: false
        type: string
        description: A valid flock_id (for returning Canarytokens for a specific Flock)
      - name: limit
        required: false
        type: string
        default: 10
        maximum: 2500
        description: The size of the pages
      - name: cursor
        required: false
        type: string
        description: A valid page cursor retrieved from the cursor element returned along with a page while
                     doing pagination
    response: A JSON structure with the current page of Canarytokens and cursors pointing to your next and previous pages.
  limit_credit_card:
    name: Credit Card Canarytoken Limit
    url: /api/v1/canarytokens/limit/credit-card
    method: GET
    description: Retrieve the Credit Card Canarytoken limit and remaining token count for your Canary Console.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
    response: A JSON structure containing the Credit Card Canarytoken kind, remaining token count, and token limit.
  credit_card_expiry_notification_disable:
    name: Disable Credit Card Canarytoken Expiry Notifications
    url: /api/v1/canarytoken/credit-card/expiry/notification/disable
    method: POST
    description: Disable expiry reminder notifications for a Credit Card Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Credit Card Canarytoken
    response: A JSON structure with result indicator.
  credit_card_expiry_notification_enable:
    name: Enable Credit Card Canarytoken Expiry Notifications
    url: /api/v1/canarytoken/credit-card/expiry/notification/enable
    method: POST
    description: Enable expiry reminder notifications for a Credit Card Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Credit Card Canarytoken
    response: A JSON structure with result indicator.
  create:
    name: Create Canarytoken
    url: /api/v1/canarytoken/create
    method: POST
    description: Create a new Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token

      - name: kind
        required: true
        type: string
        description: Specifies the type of Canarytoken. Please check "[List Canarytokens](/canarytokens/actions.html#list-kinds-of-canarytokens)" for available
                     Canarytoken kind values.

      - name: memo
        required: true
        type: string
        description: A reminder that will be included in the alert to let you know where you placed this Canarytoken, limited to 10000 characters.

      - name: aws_access_key
        required: false
        type: string
        description: AWS Access Key ID (required if automating creation of AWS S3 token)

      - name: aws_secret_key
        required: false
        type: string
        description: AWS Secret Access Key (required if automating creation of AWS S3 token)

      - name: aws_session_token
        required: false
        type: string
        description: AWS Session Token (required if automating creation of AWS S3 token, using temporary credentials)

      - name: aws_region
        required: false
        type: string
        description: AWS region (required if automating creation of AWS S3 token)

      - name: azure_id_cert_file_name
        required: false
        type: string
        description: Azure ID config will use this as the file path to the certificate (required when creating Azure ID tokens).

      - name: browser_redirect_url
        required: false
        type: string
        description: Browser redirect URL is the URL you want your Canarytoken server to redirect attackers to after they have
                     triggered your Canarytoken token (required when creating fast-redirect and slow-redirect tokens)

      - name: browser_scanner_enabled
        required: false
        type: boolean
        default: true
        description: Enables a Javascript scanner to retrieve more information
                     (only valid with 'http' Canarytokens)

      - name: cloned_web
        required: false
        type: string
        description: Domain to check against (required when creating cloned-web tokens)

      - name: custom_domain
        required: false
        type: string
        description: Specifies the custom Canarytoken domain to use (that's already been linked to the Console) when creating a Canarytoken

      - name: expiry
        required: false
        type: string
        description: Specifies the expiry when creating a Canarytoken. String format using y, mo, w, d, h are supported. E.g. 12h, 6mo (Only AWS API Key token)

      - name: doc
        required: false
        type: file
        description: Upload MS Word Document to canarytoken; optionally used with MS Word Document (doc-msword) token. With curl use the following flag
                     `-F 'doc=@upload-me.docx; type=application/vnd.openxmlformats-officedocument.wordprocessingml.document'`

      - name: exe
        required: false
        type: file
        description: The Windows executable that you would like tokened (required when creating signed-exe tokens)

      - name: expected_referrer
        required: false
        type: string
        description: The expected referrer to make a request when creating the `Cloned CSS` and `Azure Entra Login` Canarytokens.

      - name: flock_id
        required: false
        type: string
        default: "'flock:default' or flock_id of auth_token"
        description: A valid flock_id (defaults to the [Default Flock](/guide/terminology.html#default-flock) or flock id of auth_token if using Canarytoken Deploy Flock API key type)

      - name: idp_app_type
        required: false
        type: string
        description: "Type of the Fake App for the IdP App Canarytoken. Valid options are: `aws, azure, bitwarden, dropbox, duo, elasticsearch, freshbooks, gcloud, gdrive, github, gitlab, gmail, intune, jamf, jira, kibana, lastpass, ms365, msteams, onedrive, onepassword, outlook, pagerduty, sage, salesforce, sap, slack, virtru, zendesk, zoho, zoom`."

      - name: industry
        required: false
        type: string
        default: corporate
        description: "Name of Industry for MySQL Dump Canarytoken. Valid options are: `corporate`, `consulting`, `education`, `financial`, `industrial`, `legal`, `medical`, `tech`."

      - name: pdf
        required: false
        type: file
        description: Upload PDF file to canarytoken; optionally used with Adobe PDF canarytoken (pdf-acrobat-reader). With curl use the following flag
                    `-F pdf=@upload-me.pdf; type=application/pdf`

      - name: process_name
        required: false
        type: string
        description: Name of the process you want to monitor (required when creating sensitive-cmd tokens)

      - name: pwa_app_name
        required: false
        type: string
        description: Name of the Fake App for the `pwa` Canarytoken

      - name: pwa_icon
        required: false
        type: string
        description: Name of the icon used by your Fake App for the `pwa` Canarytoken

      - name: s3_log_bucket
        required: false
        type: string
        description: S3 bucket where logs will be stored (required when creating aws-s3 tokens)

      - name: s3_source_bucket
        required: false
        type: string
        description: S3 bucket to monitor for access  (required when creating aws-s3 tokens)

      - name: skip_create_if_exists
        required: false
        type: string
        default: false
        description: When enabled, if a canarytoken exists with matching `flock`, `memo`, and `kind` then the existing token will be returned instead of creating a new token. This parameter only applies to a subset of token kinds, and for certain token kinds additional parameters are matched on. [See how we match tokens](https://help.canary.tools/hc/en-gb/articles/36773376608029-How-do-I-not-create-duplicate-canarytokens#h_01KTVJFCWZPN3Y776882E1HT2A).

      - name: tokened_usernames
        required: false
        type: string
        description: A comma separated list of Active Directory usernames to token (required when creating active-directory-login tokens)

      - name: web_image
        required: false
        type: file
        description: Upload an Image file (jpeg or png) that will be displayed on the Canarytokens URL (required when creating web-image tokens)
                     With curl use the following flag&#58;
                     `-F 'web_image=@upload-me.png; type=image/png'` for png files
                     `-F 'web_image=@upload-me.jpg; type=image/jpeg'` for jpeg files

    response: A JSON structure with the created Canarytoken information.
  api_bearer_generate:
    name: Generate API Bearer Credentials
    url: /api/v1/canarytoken/api_bearer/generate
    method: POST
    description: Generate a decoy API bearer credential from an existing API Bearer Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: An API key with permission to manage the parent Canarytoken, or a Canarytoken Deploy Key scoped to its Flock.
      - name: canarytoken
        required: true
        type: string
        description: The ID of the parent API Bearer Canarytoken, not a generated bearer credential.
      - name: reminder
        required: true
        type: string
        description: A reminder of 1 to 100 characters shown in alerts for this credential. Use it to identify the workload or deployment.
    response: A JSON object with the result indicator, the decoy API URL (`api_url`), and the generated bearer credential (`api_bearer_token`).
  delete:
    name: Delete Canarytoken
    url: /api/v1/canarytoken/delete
    method: POST
    description: Delete a Canarytoken. You'll need to delete all incidents on a token before you can delete the token itself. If there are still incidents
                  attached to the token, you can specify `clear_incidents=true` to delete them all.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
      - name: clear_incidents
        required: false
        type: boolean
        description: Delete associated incidents
    response: A JSON structure with result indicator.
  bulk_delete:
    name: Bulk Delete Canarytokens
    url: /api/v1/canarytokens/delete
    method: POST
    description: Bulk delete Canarytokens that match the specified criterion. If clear_incidents is specified, all incidents on all tokens to be deleted will also be deleted. If clear_incidents is not specified or false and any incidents exist on matching tokens, no tokens will be deleted and an error returned.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: domains
        required: true
        type: string
        description: A comma separated list of custom domains from which all tokens should be deleted.
      - name: clear_incidents
        required: false
        type: boolean
        description: If true, delete all incidents on all matching tokens before deleting matching tokens
    response: A JSON structure with result indicator.
  disable:
    name: Disable Canarytoken
    url: /api/v1/canarytoken/disable
    method: POST
    description: Disable a Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
    response: A JSON structure with result indicator.
  download:
    name: Download Canarytoken
    url: /api/v1/canarytoken/download
    method: GET
    description: Download the generated file (if one exists) for the supplied Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: An identifier for a Canarytoken that supports downloadable files
    response: A file if the Canarytoken supports file generation, otherwise an error.
  enable:
    name: Enable Canarytoken
    url: /api/v1/canarytoken/enable
    method: POST
    description: Enable a disabled Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
    response: A JSON structure with result indicator.
  fetch:
    name: Fetch a Canarytoken
    url: /api/v1/canarytoken/fetch
    method: GET
    description: Fetch information about a specific Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
    response: A JSON structure with the Canarytoken.
  remove_s3:
    name: Remove AWS S3 Canarytoken
    url: /api/v1/canarytoken/remove/s3
    method: POST
    description: Remove an AWS S3 Canarytoken from your Amazon console.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
      - name: aws_access_key
        required: true
        type: string
        description: AWS Access Key ID (this is not stored on the Console and is only used for
                     the duration of the operation)
      - name: aws_secret_key
        required: true
        type: string
        description: AWS Secret Access Key (this is not stored on the Console and is only used
                     for the duration of the operation)
      - name: aws_session_token
        required: false
        type: string
        description: AWS Session Token. Required when using temporary AWS authentication (this
                     is not stored on the Console and is only used
                     for the duration of the operation)
      - name: aws_region
        required: true
        type: string
        description: AWS Region where the token is located
      - name: delete_buckets
        required: false
        type: boolean
        default: false
        description: Boolean indicating if buckets must be deleted
      - name: s3_source_bucket
        required: false
        type: string
        description: Name of the S3 bucket which was being monitored
                     (required if delete_buckets is true)
    response: A JSON structure with result indicator.
  update:
    name: Update Canarytoken Memo
    url: /api/v1/canarytoken/update
    method: POST
    description: Update the memo of a Canarytoken.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken
      - name: memo
        required: true
        type: string
        description: A reminder that will be included in the alert to let you know where you placed this Canarytoken, limited to 10000 characters.
    response: A JSON structure with result indicator.
  update_redirect_url:
    name: Update Canarytoken Redirect URL
    url: /api/v1/canarytoken/update/redirect_url
    method: POST
    description: Update the redirect URL of a Canarytoken that supports redirects.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken that supports redirects (e.g. slow redirect token or QR code token)
      - name: redirect_url
        required: true
        type: string
        description: A valid url that the user should be redirected to after opening the Canarytoken
    response: A JSON structure with result indicator.
  remove_redirect_url:
    name: Remove Canarytoken Redirect URL
    url: /api/v1/canarytoken/remove/redirect_url
    method: POST
    description: Remove the redirect URL of a Canarytoken that supports optional redirects.
    params:
      - name: auth_token
        required: true
        type: string
        description: A valid auth token
      - name: canarytoken
        required: true
        type: string
        description: A valid Canarytoken that supports optional redirects (e.g. QR code token)
    response: A JSON structure with result indicator.
---

# Actions

<APIEndpoints :endpoints="$page.frontmatter.endpoints" :path="$page.regularPath">

::::: slot details

These are a collection of endpoints that allow you to mint new, interact with, and view your existing Canarytokens.

:::::

</APIEndpoints>

## List Kinds of Canarytokens

::: tip
The values returned by this Canarytokens API correspond to the `kind` parameter used to create
Canarytokens. As an example, if you wanted to create a Cloned Web Canarytoken, you would check the
response to this Canarytokens API and use `cloned-web` to define the Canarytoken type you wish to create.
:::

<APIDetails :endpoint="$page.frontmatter.endpoints.list_canarytokens">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytokens/list \
  -d auth_token=EXAMPLE_AUTH_TOKEN -G
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytokens/list'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN'
}

r = requests.get(url, params=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "canarytokens": {
      "active-directory-login": "Active Directory Login",
      "api-bearer": "API Bearer",
      "autoreg-google-docs": "Google Doc",
      "autoreg-google-sheets": "Google Sheet",
      "aws-id": "AWS API Key",
      "aws-s3": "AWS S3 Bucket",
      "azure-entra-login": "Azure Entra Login",
      "azure-id": "Azure Login Certificate and Config",
      "browser-cookie": "Browser Cookie",
      "cloned-css": "CSS cloned site",
      "cloned-web": "Cloned Website",
      "credit-card": "Credit Card",
      "dns": "DNS",
      "doc-msexcel": "MS Excel Document",
      "doc-msword": "MS Word Document",
      "fast-redirect": "Fast Redirect",
      "gmail": "Gmail",
      "google-docs": "Google Doc",
      "google-sheets": "Google Sheet",
      "http": "Web Bug",
      "idp-app": "IdP App",
      "msexcel-macro": "MS Excel Macro Document",
      "msword-macro": "MS Word Macro Document",
      "mysql-dump": "MySQL Dump File",
      "office365mail": "Office 365 Mail Bug",
      "pdf-acrobat-reader": "Acrobat PDF",
      "pwa": "Fake App",
      "qr-code": "QR Code",
      "sensitive-cmd": "Sensitive Command",
      "signed-exe": "Custom Exe/Binary",
      "slack-api": "Slack API Key",
      "slow-redirect": "Slow Redirect",
      "web-image": "Custom Web Image",
      "windows-dir": "Windows Folder",
      "wireguard": "WireGuard VPN",
  },
    "result": "success"
}
```
:::

:::::

</APIDetails>

## Credit Card Canarytoken Limit

<APIDetails :endpoint="$page.frontmatter.endpoints.limit_credit_card">

::::: slot description

Retrieve the Credit Card Canarytoken limit and the number of Credit Card Canarytokens still available on the Canary Console.

:::::

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytokens/limit/credit-card \
  -d auth_token=EXAMPLE_AUTH_TOKEN -G
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytokens/limit/credit-card'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN'
}

r = requests.get(url, params=payload)

print(r.json())
```

:::

::::

::: api-response
```json
{
  "kind": "credit-card",
  "limit": 4,
  "remaining": 3,
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Disable Credit Card Canarytoken Expiry Notifications

<APIDetails :endpoint="$page.frontmatter.endpoints.credit_card_expiry_notification_disable">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/credit-card/expiry/notification/disable \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/credit-card/expiry/notification/disable'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::

::: api-response
```json
{
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Enable Credit Card Canarytoken Expiry Notifications

<APIDetails :endpoint="$page.frontmatter.endpoints.credit_card_expiry_notification_enable">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/credit-card/expiry/notification/enable \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/credit-card/expiry/notification/enable'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::

::: api-response
```json
{
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Paginate Canarytokens

<APIDetails :endpoint="$page.frontmatter.endpoints.paginate">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytokens/paginate \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d limit=3
  -G
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytokens/paginate'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'limit':'3'
}

r = requests.get(url, params=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "canarytokens": [
    {
      "access_key_id": "<aws_access_key_id>",
      "canarytoken": "<token_code>",
      "created": "1586249510.069870",
      "created_printable": "2020-04-07 08:51:50 (UTC)",
      "enabled": true,
      "factory_auth": "<factory_auth_token>",
      "flock_id": "flock:default",
      "hostname": "<token_hostname>",
      "key": "<token_key>",
      "kind": "aws-id",
      "memo": "Example Memo",
      "node_id": "<node_id>",
      "renders": {
        "aws-id": "\n    [default]\n    aws_access_key_id = <aws_access_key_id>\n    aws_secret_access_key = <aws_secret_access_key>"
      },
      "secret_access_key": "<aws_secret_access_key>",
      "triggered_count": 0,
      "updated_id": 17,
      "url": "<token_url>",
      "username": "<user_name>"
    },
    {
      "access_key_id": "<aws_access_key_id>",
      "canarytoken": "<token_code>",
      "created": "1586246956.323499",
      "created_printable": "2020-04-07 08:09:16 (UTC)",
      "enabled": true,
      "factory_auth": "<factory_auth_token>",
      "flock_id": "flock:default",
      "hostname": "<token_hostname>",
      "key": "<token_key>",
      "kind": "aws-id",
      "memo": "Example Memo",
      "node_id": "<node_id>",
      "renders": {
        "aws-id": "\n    [default]\n    aws_access_key_id = <aws_access_key_id>\n    aws_secret_access_key = <aws_secret_access_key>"
      },
      "secret_access_key": "<aws_secret_access_key>",
      "triggered_count": 4,
      "updated_id": 14,
      "url": "<token_url>",
      "username": "<user_name>"
    },
    {
      "canarytoken": "<token_code>",
      "cloned_web": "<cloned_domain>",
      "created": "1586183526.183108",
      "created_printable": "2020-04-06 14:32:06 (UTC)",
      "enabled": true,
      "flock_id": "flock:default",
      "hostname": "<token_hostname>",
      "key": "<token_key>",
      "kind": "cloned-web",
      "memo": "Cloned website detector on <cloned_domain>",
      "node_id": "<node_id>",
      "renders": {
        "cloned-web": "<script>\n    if (document.domain != \"<cloned_domain>\" && document.domain != \"<cloned_domain>\") {\n        var l = location.href;\n        var r = document.referrer;\n        var m = new Image();\n        m.src = \"<token_url>\" + encodeURI(l) + \"&r=\" + encodeURI(r);\n    }\n</script>"
      },
      "triggered_count": 0,
      "updated_id": 12,
      "url": "<token_url>"
    }
  ],
  "cursor": {
    "next": "MToxMjozOjQ6Mjo0",
    "next_link": "https://EXAMPLE.canary.tools/api/v1/canarytokens/paginate?cursor=MToxMjozOjQ6Mjo0&auth_token=EXAMPLE_AUTH_TOKEN",
    "prev": null,
    "prev_link": null
  },
  "page_num": 1,
  "page_total": 4,
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Create Canarytoken

For API Bearer Canarytokens, set `kind=api-bearer` to create the parent, then [generate the credentials to deploy](#generate-api-bearer-credentials).

<APIDetails :endpoint="$page.frontmatter.endpoints.create">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/create \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d memo='Example Memo' \
  -d kind=EXAMPLE_KIND
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/create'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'memo': 'Example Memo',
  'kind': 'EXAMPLE_TOKEN_KIND'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "canarytoken": {
    "browser_scanner_enabled": true,
    "canarytoken": "<token_code>",
    "created": "1586161315.087693",
    "created_printable": "2020-04-06 08:21:55 (UTC)",
    "enabled": true,
    "flock_id": "flock:default",
    "hostname": "<token_hostname>",
    "key": "<token_key>",
    "kind": "http",
    "memo": "Example Memo",
    "triggered_count": 0,
    "updated_id": 7,
    "url": "<token_url>"
  },
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Generate API Bearer Credentials

<APIDetails :endpoint="$page.frontmatter.endpoints.api_bearer_generate">

::::: slot description

Generate a decoy API bearer credential from an existing [API Bearer Canarytoken](#create-canarytoken). Pass the parent ID returned as `canarytoken.canarytoken` by the create endpoint.

Deploy the returned `api_url` and `api_bearer_token` together. A request to the decoy URL with `Authorization: Bearer <api_bearer_token>` can trigger an alert, which includes the credential's reminder.

You can generate many credentials from one parent. The Console does not store them individually, so generating a replacement does not revoke the previous credential. [Disabling](#disable-canarytoken) or [deleting](#delete-canarytoken) the parent stops all its credentials from triggering alerts. [Re-enabling](#enable-canarytoken) a disabled parent lets its existing credentials trigger again.

:::::

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/api_bearer/generate \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_PARENT_CANARYTOKEN \
  --data-urlencode 'reminder=billing-api production deployment'
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/api_bearer/generate'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_PARENT_CANARYTOKEN',
  'reminder': 'billing-api production deployment'
}

r = requests.post(url, data=payload)
r.raise_for_status()
credentials = r.json()
```

:::

::::

::: api-response
```json
{
  "result": "success",
  "api_url": "https://api.example.com",
  "api_bearer_token": "EXAMPLE_BEARER_CREDENTIAL"
}
```
:::

:::::

</APIDetails>

## Delete Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.delete">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/delete \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/delete'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Bulk Delete Canarytokens

<APIDetails :endpoint="$page.frontmatter.endpoints.bulk_delete">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytokens/delete \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d domains="EXAMPLE_DOMAIN1,EXAMPLE_DOMAIN2"
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytokens/delete'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'domains': 'EXAMPLE_DOMAIN1,EXAMPLE_DOMAIN2'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success",
  "deleted_count": 1
}
```
:::

:::::

</APIDetails>

## Disable Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.disable">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/disable \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/disable'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Download Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.download">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/download \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN \
  -G -L -O -J
```

:::

::: tab "Python"

``` python
import requests
import re


url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/download'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.get(url, allow_redirects=True, params=payload)
filename = re.findall("filename=(.+)", r.headers["Content-Disposition"])[0]
with open(filename, 'wb') as f:
    f.write(r.content)
```

:::

::::

::: api-response
```bash
$ ls -l
-rw-r--r--  1 user  thinkst  5095 Apr  7 12:29 <filename>
```
:::

:::::

</APIDetails>

## Enable Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.enable">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/enable \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/enable'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success"
}
```
:::

:::::

</APIDetails>

## Fetch a Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.fetch">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/fetch \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN \
  -G
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/fetch'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.get(url, params=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success",
  "token": {
    "canarytoken": "<token_code>",
    "created": "1585947523.255526",
    "created_printable": "2020-04-03 20:58:43 (UTC)",
    "enabled": true,
    "flock_id": "flock:default",
    "hostname": "<token_hostname>",
    "key": "<token_key>",
    "kind": "dns",
    "memo": "Example Memo",
    "triggered_count": 0,
    "updated_id": 4,
    "url": "<token_url>"
  }
}
```
:::

:::::

</APIDetails>

## Remove AWS S3 Canarytoken

<APIDetails :endpoint="$page.frontmatter.endpoints.remove_s3">

::::: slot example

:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/remove/s3 \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN \
  -d aws_access_key=EXAMPLE_AWS_ACCESS_KEY \
  -d aws_secret_key=EXAMPLE_AWS_SECRET_KEY \
  -d aws_region=EXAMPLE_AWS_REGION
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/remove/s3'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN',
  'aws_access_key': 'EXAMPLE_AWS_ACCESS_KEY',
  'aws_secret_key': 'EXAMPLE_AWS_SECRET_KEY',
  'aws_region': 'EXAMPLE_AWS_REGION'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::

::: api-response

```json
{
  "result": "success"
}
```

:::

:::::

</APIDetails>

## Update Canarytoken Memo

<APIDetails :endpoint="$page.frontmatter.endpoints.update">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/update \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN \
  -d memo='Example Memo'
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/update'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN',
  'memo': 'Example Memo'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success",
  "token": {
    "canarytoken": "<token_code>",
    "created": "1585947523.255526",
    "created_printable": "2020-04-03 20:58:43 (UTC)",
    "enabled": true,
    "flock_id": "flock:default",
    "hostname": "<token_hostname>",
    "key": "<token_key>",
    "kind": "dns",
    "memo": "Updated Example Memo",
    "triggered_count": 0,
    "updated_id": 4,
    "url": "<token_url>"
  }
}
```
:::

:::::

</APIDetails>

## Update Canarytoken Redirect URL

<APIDetails :endpoint="$page.frontmatter.endpoints.update_redirect_url">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/update/redirect_url \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN \
  -d redirect_url='https://example.com'
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/update/redirect_url'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN',
  'redirect_url': 'https://example.com'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success",
  "token": {
    "browser_redirect_url": "https://example.com",
    "browser_scanner_enabled": false,
    "canarytoken": "<token_code>",
    "created": "1774610690.455351",
    "created_printable": "2026-03-27 11:24:50 (UTC)",
    "enabled": true,
    "flock_id": "flock:default",
    "hostname": "<token_hostname>",
    "key": "<token_key>",
    "kind": "fast-redirect",
    "kind_description": "Fast Redirect",
    "memo": "Example Memo",
    "triggered_count": 0,
    "updated_id": 6,
    "canarytoken": "<token_url>"
  }
}
```
:::

:::::

</APIDetails>

## Remove Canarytoken Redirect URL

<APIDetails :endpoint="$page.frontmatter.endpoints.remove_redirect_url">

::::: slot example


:::: tabs :options="{ useUrlFragment: false }"

::: tab "cURL"

``` bash
curl https://EXAMPLE.canary.tools/api/v1/canarytoken/remove/redirect_url \
  -d auth_token=EXAMPLE_AUTH_TOKEN \
  -d canarytoken=EXAMPLE_CANARYTOKEN
```

:::

::: tab "Python"

``` python
import requests

url = 'https://EXAMPLE.canary.tools/api/v1/canarytoken/remove/redirect_url'

payload = {
  'auth_token': 'EXAMPLE_AUTH_TOKEN',
  'canarytoken': 'EXAMPLE_CANARYTOKEN'
}

r = requests.post(url, data=payload)

print(r.json())
```

:::

::::


::: api-response
```json
{
  "result": "success",
  "token": {
    "browser_redirect_url": "",
    "browser_scanner_enabled": false,
    "canarytoken": "<token_code>",
    "created": "1776168497.972660",
    "created_printable": "2026-04-14 12:08:17 (UTC)",
    "enabled": true,
    "flock_id": "flock:default",
    "hostname": "<token_hostname>",
    "key": "<token_key>",
    "kind": "qr-code",
    "kind_description": "QR Code",
    "memo": "Example Memo",
    "qr_code": "<qr_code>",
    "triggered_count": 0,
    "updated_id": 11,
    "canarytoken": "<token_url>"
  }
}
```
:::

:::::

</APIDetails>
