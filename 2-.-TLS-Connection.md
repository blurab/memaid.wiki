## Connectivity Overview

All APIs exposed by TSH require to go **TLS mutual authentication**, this is valid for incoming as well as for outgoing API from TSH.

TLS connectivity setup is the first step of the setup and it needs to be performed before the configuration of the TSH services.
The TSH platform has a single endpoint for all TSH APIs. It means that TLS connectivity setup is done only once for all TSH services.

As a consumer of TSH APIs, you are known as a "**customer**" or "**actor**" and as such you have a **customer identifier** within TSH. This identifier is important because the TLS connectivity is setup individually for each **customer identifier**.

TLS connectivity must be establish explicitely for each TSH environment, each of them being isolated :
* Pre-production
* Production

![](https://github.com/blurab/memaid/blob/master/A.png)

## Incoming Flow from your host to Thales TSH

Once establish, the SSL connectivity is used for all TSH API, but actual endpoints may differ depending on the TSH service you are reaching.

|Service | Endpoint |
|------|-------------|
|TMG API | Pre-prod : https://api.us.cbp-st.gemalto.com/1/ <br/> Prod : https://api.us.cbp.gemalto.com/1/ |
|TSH API (Issuer, TSP, Wallet Aux, etc) | Pre-prod : https://api.dbp-stg.thalescloud.io <br/> Prod : https://api.dbp.thalescloud.io</br>|

Your customer client certificate (self-signed) must be endorsed (certificate pinning) in TSH. This endorsement is done through our TSH Portal for Issuers and manually exchanged for Merchants (see below).


General requirements:
1. Mutual Authentication
2. TLS 1.2 (or higher)
3. Over the internet (no IP whitelisting)
6. Thales server CA : Digicert SHA2 High Assurance server CA
7. Customer client certificate must be a self-signed certificate with following requirement (see below)

Self-signed certificate requirements:
1. Expiry date 2 years maximum
2. Algorith: elliptic curve with key size 256-bits or key size 384-bits or RSA 2048 bits algorithm sha256. Elliptic curve is preferred to RSA. Supported curve are prime256v1 and secp384r1.
3. Common Name : format and value is enforced and checked by Thales, the value that you should use (per environment) will be provided to you within the TSH Portal.

## Outgoing Flow from Thales TSH to your host

General requirements:
1. Mutual Authentication
2. TLS 1.2 (or higher)
3. Your server must run on port 443 (or 8443, but 443 is preferred)
6. Over the internet (no IP whitelisting)
7. You must trust Thales Client CA to authenticate our client certificate. Our Client CA is available for download from our TSH Portal for Issuer and manually exchanged for Merchant.
8. Thales TSH must trust your server certificate, for this you must provide your server CA Chain to be endorse through our TSH Portal for Issuer and manually exchanged for Merchant.

You must endorse only our Client CA, and you must not "pin" the client certificate. Our client certificate are signed by our Client CA. TSH may rotate its client certificate any time before their expiry date without notice to you.

The Certificate exchange process is manage through GTO TSH portal as follow:
![](https://github.com/blurab/memaid/blob/master/B.png)

Using the credential provided by Thales integration team, you can access to the portal using the link bellow
[Link to the portal ](https://dps.portal.gemalto.com)



This table sum-up the different assets exchange through TSH portal for TLS connection setup:

|Asset | Description |
|------|-------------|
|TSH_TLS_SERVER_CERTIFICATE_CHAIN | This is the *server* certificate chain of TSH <br/> You must **trust** it in order to establish TLS connection from your backend to TSH |
|TSH_TLS_CLIENT_CERTIFICATE | This is the *client* certificate of TSH <br/> You must **trust** it in order to accept TLS connection from TSH to your backend |
| TSH_INBOUND_HOST | This is the TSH host name you must use to target TSH platform <br/> This host is used in combination of the API base path to target|
|CUSTOMER_TLS_SERVER_CERTIFICATE_CHAIN| It is provided by you <br/> This is the *server* certificate chain of your backend, the TSH use it to **trust** it in order to establish TLS connection from TSH to your Backend|
|CUSTOMER_TLS_CLIENT_CERTIFICATE| It is provided by you <br/> This is the *client* certificate of the your backend, the TSH use it to **trust** it in order to accept TLS connection from your Backend to TSH|
| ISSUER_HOST | This is the host name that TSH will use to target your backend <br/> This host is used in combination of the API base path to target|
