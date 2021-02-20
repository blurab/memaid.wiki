# Use Cases
## Account Management
### Consumer SignUp 
#### User Experience
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612332884818)
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612332998305)
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612332975698)
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612333301188)
#### Technical Flow
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612282335254)
When card is created:

    we must find a way to reference a 'profile'  for
        Account spending limits, etc .... ,
        debit/credit/prepaid card
        payment scheme
        curency
        etc..
    the IBAN ,do you considere it is something which is part of the core banking ?
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612282409526)
### Main Screen Information
#### User Experience
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612334707360)
* Need to define how Thales must manage the balance (with current balance and forcast balance)
* Need to define how Thales retrieve the transaction history 
	* Would prefer to keep last X transactions on Thales side
	* Need a request to fetch transaction from a given date range if user click on 'View More'
### Card Control
To Be Define 
* how to let user controling its spending limit for online payment, in store , mobile payment, etc... 
* Thales needs to give options to enable/disable physical card payment (card lost use case) 
* Add screen for 'Digtial Card control': 
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612337210876)
### Close Account
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612443235513)
## Payment
### eCommerce Payment - 3DSV2 - OOB unsing Thales SCA
To Be Define
### eCommerce Payment - 3DSV1
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612443011271)
### Payment With a 'Token' (HCE)
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612443059342)
## Card Digitization
### OEM Pay - Card Digitization 
#### Yellow Flow
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612443172205)
## Physical Card
### creation - issuance
![](__s3.amazonaws.com_user-content.stoplight.io_13791_1612282943218)
###### supported PIN formats 
The Digital Pin platform accept the following format to receive the PIN inside the webservice call for provisioning:
- ISO-0
- ISO-2

####### ISO-0
######## ISO-0 input data: EncryptionInformation
This object define the different value applicable for encryption of a pin in ISO-0 format under a KME.</br>
**If pin is in ISO-2 format and encrypted under a KEK please do not use this object and any of the parameters inside**
|Parameter name|Description|Type|Example|
|---------------|------------------------|--------------|------------|
|pinDiversifier|For ISO-0 format, 6 bytes data used (to replace the part of PAN) to diversify the PIN block |String(12 digits)|123456123456 (ONLY in NUMBER/digit format). PAN can’t be use (Visa requirements reason).|
|kmeIdp|Data needed to identify the KME used:Identity proprietary (idp)|Hexadecimal String(10 digits)|a fix value (ex : 0123456789 )|
|kmeIdc|Data needed to identify the KME used: identity complementary (idc)|Hexadecimal String (24 digits)|a fix value (ex : 012345678901234567890123 )|
|inputKekPinCryptogram|16 bytes of Kek Pin cryptogram, it is the value of the Kek Pin encrypted under the KEK|String (32 digits)|KEKPIN Cryptogram : 69AE702C4107F15A0917E3E07981C154<br>Calculation:<br>Clear value of KEKPIN : 000102030405060708090A0B0C0D0E0F<br>Sample Challenge : 33333333333333333333333333333333<BR>KEK_BIS : 3C3D3E3F38393A3B3435363730313233|
|inputKekPinKcv|KCV of KekPin|String (6 digits)|DDADA1|
|inputKekCryptogram|16 bytes of Kek cryptogram, it is the value of the Kek encrypted under the KME.|String (32 digits)|KEK Cryptogram : 2AB01BFDAB23B611BDDD2EAD8AEE62E5<BR>Calculation:<BR>Clear Value of KEK : 0F0E0D0C0B0A09080706050403020100 <BR>Sample Challenge : 11111111111111111111111111111111<BR>KME_BIS : 11003322554477669988BBAADDCCFFEE<BR>Clear Value of KME 00112233445566778899AABBCCDDEEFF|
|inputKekKcv|KCV of Kek|String (6 digits)|18EEFB|
|inputKekChallenge|The inputKekChallenge parameter is a 14-bytes length string variable containing the challenge used in inputKek computation.<BR>Only used if inputKekCryptogram_length is not null.<BR>This challenge SHALL be sent as the concatenation of the tag <S7> and <S8> which are tags used for Personalization(S7:KEK identifiant + S8: KEK usage control)<br>Ex: if we have<br>`<S7>02CEEE5612648E0000201410<S7>`<br>`<S8>2000<S8>`<br>Then (without parity bytes)<br>`<inputKekChallenge>`<br>`02CEEE5612648E00002014102000`<br>`</inputKekChallenge>`<br>Then (with parity bytes)<br>`<inputKekChallenge>`<br>`0267BACB6192921C0101080240808001`<br>`</inputKekChallenge>`<br>|String (28 digits without parity bytes)<br> or (32 digits with parity bytes)|OPTIONAL<br>If not present, this field will be set with default value which is :<br>00000000000000000000000000000000<br>Algorithm odd parity :<br>Hex string: 0284974999991000000003012000<br>Binary code: 0000001010000100100101110100100110011001100110010001000000000000000000000000000000000011000000010010000000000000<br>Challenge:<br>00000010010000110010010111101001100110001100110101100100001000000000000100000001000000010000000100110001000010001000000000000001<br><br>Challenge Hex string: 024325E998CD64200101010131088001<br>|
|kekPinChallenge|The kekPinChallenge parameter is a 16-bytes length string variable containing the challenge used in Input_Kek_PIN computation.<br>Only used if InputKekPinCryptogram_length is not null.<br>This challenge SHALL be sent as the concatenation of the tag `<S11>` and `<S12>` which are tags used for Personalization(S11: Cyphering key identifiant + S12: usage control)<br>Ex: if we have<br>`<S11>06CEEE5612648E0000201401<S11>`<br>`<S12>1000<S12>`<br>Then (without parity bytes)<br>`<kekPinChallenge>`<br>`06CEEE5612648E00002014011000`<br>`</kekPinChallenge>`<br>Then (with parity bytes)<br>`<kekPinChallenge>`<br>`0767BACB6192921C0101080240084001`<br>`</kekPinChallenge>`|String (28 digits without parity bytes)<br>or<br>(32 digits with parity bytes)|OPTIONAL<br>If not present, this field will be set with default value which is :<br>00000000000000000000000000000000<br>Algorithm odd parity :<br>Hex string: 0284974999991000000003012000<br>Binary code: 0000001010000100100101110100100110011001100110010001<br>	000000000000000000000000000000000011000000010010000000000000<br>Challenge:<br>00000010010000110010010111101001100110001100110101100100001000000000000100000001000000010000000100110001000010001000000000000001<br>Challenge Hex string: 024325E998CD64200101010131088001<br>|
	
*Additionnal information about the ISO-0 fields*:<br>
- IDP and IDC values: Allow Pin By E-Channel to select the right KME part used to encrypt the PIN
- InputKekCryptogram: KEK encrypted under KME and inputKekChallenge
- InputKekPinCryptogram: KEK Pin encrypted under KEK and kekPinChallenge
- PinDiversifier: The diversifier XORed to pin in ISO-0 format before encryption process (as describe in the next section: ISO-0 format)

######## ISO-0 format:
PIN clear: 1234
String1: 041234FFFFFFFFFF<br>
Diversifier (field: pinDiversifier=123456123456): 0000123456123456<br>
Pin ISO-0 format: 041226CBA9EDCBA9<br>
Pin block (field: pin): 29819F682F316CFC<br>
*Note*:
- 0 is a constant (0 for ISO-0)
- 4 the length of the Pin
- 1234 the PIN
- FF… the padding to make an 8-byte long string

######## ISO-0 Decyption algorithm:
inputKekChallenge = calculation [KEK challenge]<br>
InputKekCryptogram = XOR between [KME] and [inputKekChallenge]<br>
KEK_Dec = DES/3DES ([KME_Bis], [KEK]) (_Dec= Decipher)<br>
kekPinChallenge = calculation [KC Challenge]<br>
InputKekPinCryptogram = XOR between [KEK_Dec] and [kekPinChallenge]<br>
KC_Dec = DES/3DES ([KEK_Bis], [KC])<br>
CPC_Dec (ISO-0) = DES/3DES ([KC_Dec], [CPC]) (Ciphered PIN code: pin given as input parameter to Pin By E-Channel)<br>
PIN (in clear) = XOR between [CPC_Dec] and [0000 + pinDiversifier] (The diversifiant padded with 4 zeros on the left)<br>

######## ISO-0 Encryption algorithm:
inputPinBlockValue = XoR (ISO-0 PIN, 0x0000 | 12 digits of PINDiversifier)<br>
inputPinBlock = [inputPinBlockValue]inputKekPin<br>
inputKekPinCryptogram = [inputKekPin]inputKek xor inputKekPinChallenge<br>
inputKekCryptogram = [inputKek]KME xor inputKekChallenge<br>
	
####### ISO-2

*Sample of a PIN formated ISO-2*:</BR>

PIN clear: 1234</BR>
Pin in clear ISO-2: 241234FFFFFFFFFF</BR>
Note:
- 2 is a constant (2 for ISO-2),
- 4 the length of the Pin
- 1234 the PIN
- FF… the padding to make an 8-byte long string

*ISO-2 Encryption algorithm*:</BR>

KEK value: 00112233445566778899aabbccddeeff</BR>
Pin block (field pin) =3DES(00112233445566778899aabbccddeeff)[241234FFFFFFFFFF] = 7161150AF6ECAB83</BR>
Authentication code (password) encryption:</BR>
Lets say that password (auth code) is a1b2j34h and the enciphering key is 0123456789ABCDEFFEDCBA9876543210.</BR>
The phone number is first converted to hexadecimal and padded with “0” to make an 8-byte or 16-byte long string:</BR>
613162326A333468 (no padding in this case )</BR>
Then it is enciphered with the 3-DES key :</BR>
3DES(0123456789ABCDEFFEDCBA9876543210)\[613162326A333468\] = 6DFF43409B9E1714</BR>

### PIN Reminder
To Be Define
## Card / Account Product Management
* Spending limits
* Shipment option
* PIN managemend definition/distribution
* EMV Parameters
* Scheme
* 
