## Connectivity Overview

All APIs exposed by TSH require to go **TLS mutual authentication**, this is valid for incoming as well as for outgoing API from TSH.

TLS connectivity setup is the first step of the setup and it needs to be performed before the configuration of the TSH services.
The TSH platform has a single endpoint for all TSH APIs. It means that TLS connectivity setup is done only once for all TSH services.

As a consumer of TSH APIs, you are known as a "**customer**" or "**actor**" and as such you have a **customer identifier** within TSH. This identifier is important because the TLS connectivity is setup individually for each **customer identifier**.

TLS connectivity must be establish explicitely for each TSH environment, each of them being isolated :
* Pre-production
* Production
