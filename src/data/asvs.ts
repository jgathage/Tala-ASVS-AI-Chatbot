export interface ASVSRequirement {
  id: string;
  description: string;
  level: number;
  chapter: string;
  section: string;
}

export const ASVS_REQUIREMENTS: ASVSRequirement[] = [
  // V1 Encoding and Sanitization
  {
    id: "1.1.1",
    description: "Verify that input is decoded or unescaped into a canonical form only once, it is only decoded when encoded data in that form is expected, and that this is done before processing the input further, for example it is not performed after input validation or sanitization.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.1 Encoding and Sanitization Architecture"
  },
  {
    id: "1.1.2",
    description: "Verify that the application performs output encoding and escaping either as a final step before being used by the interpreter for which it is intended or by the interpreter itself.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.1 Encoding and Sanitization Architecture"
  },
  {
    id: "1.2.1",
    description: "Verify that output encoding for an HTTP response, HTML document, or XML document is relevant for the context required, such as encoding the relevant characters for HTML elements, HTML attributes, HTML comments, CSS, or HTTP header fields, to avoid changing the message or document structure.",
    level: 1,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.2",
    description: "Verify that when dynamically building URLs, untrusted data is encoded according to its context (e.g., URL encoding or base64url encoding for query or path parameters). Ensure that only safe URL protocols are permitted (e.g., disallow javascript: or data:).",
    level: 1,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.3",
    description: "Verify that output encoding or escaping is used when dynamically building JavaScript content (including JSON), to avoid changing the message or document structure (to avoid JavaScript and JSON injection).",
    level: 1,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.4",
    description: "Verify that data selection or database queries (e.g., SQL, HQL, NoSQL, Cypher) use parameterized queries, ORMs, entity frameworks, or are otherwise protected from SQL Injection and other database injection attacks. This is also relevant when writing stored procedures.",
    level: 1,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.5",
    description: "Verify that the application protects against OS command injection and that operating system calls use parameterized OS queries or use contextual command line output encoding.",
    level: 1,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.6",
    description: "Verify that the application protects against LDAP injection vulnerabilities, or that specific security controls to prevent LDAP injection have been implemented.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.7",
    description: "Verify that the application is protected against XPath injection attacks by using query parameterization or precompiled queries.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.8",
    description: "Verify that LaTeX processors are configured securely (such as not using the \"–shell-escape\" flag) and an allowlist of commands is used to prevent LaTeX injection attacks.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.9",
    description: "Verify that the application escapes special characters in regular expressions (typically using a backslash) to prevent them from being misinterpreted as metacharacters.",
    level: 2,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  {
    id: "1.2.10",
    description: "Verify that the application is protected against CSV and Formula Injection. The application must follow the escaping rules defined in RFC 4180 sections 2.6 and 2.7 when exporting CSV content. Additionally, when exporting to CSV or other spreadsheet formats (such as XLS, XLSX, or ODF), special characters (including '=', '+', '-', '@', '\\t' (tab), and '\\0' (null character)) must be escaped with a single quote if they appear as the first character in a field value.",
    level: 3,
    chapter: "V1 Encoding and Sanitization",
    section: "V1.2 Injection Prevention"
  },
  // V2 Validation and Business Logic
  {
    id: "2.1.1",
    description: "Verify that the application's documentation defines input validation rules for how to check the validity of data items against an expected structure. This could be common data formats such as credit card numbers, email addresses, telephone numbers, or it could be an internal data format.",
    level: 1,
    chapter: "V2 Validation and Business Logic",
    section: "V2.1 Validation and Business Logic Documentation"
  },
  {
    id: "2.1.2",
    description: "Verify that the application's documentation defines how to validate the logical and contextual consistency of combined data items, such as checking that suburb and ZIP code match.",
    level: 2,
    chapter: "V2 Validation and Business Logic",
    section: "V2.1 Validation and Business Logic Documentation"
  },
  {
    id: "2.1.3",
    description: "Verify that expectations for business logic limits and validations are documented, including both per-user and globally across the application.",
    level: 2,
    chapter: "V2 Validation and Business Logic",
    section: "V2.1 Validation and Business Logic Documentation"
  },
  {
    id: "2.2.1",
    description: "Verify that input is validated to enforce business or functional expectations for that input. This should either use positive validation against an allow list of values, patterns, and ranges, or be based on comparing the input to an expected structure and logical limits according to predefined rules. For L1, this can focus on input which is used to make specific business or security decisions. For L2 and up, this should apply to all input.",
    level: 1,
    chapter: "V2 Validation and Business Logic",
    section: "V2.2 Input Validation"
  },
  {
    id: "2.2.2",
    description: "Verify that the application is designed to enforce input validation at a trusted service layer. While client-side validation improves usability and should be encouraged, it must not be relied upon as a security control.",
    level: 1,
    chapter: "V2 Validation and Business Logic",
    section: "V2.2 Input Validation"
  },
  {
    id: "2.2.3",
    description: "Verify that the application ensures that combinations of related data items are reasonable according to the pre-defined rules.",
    level: 2,
    chapter: "V2 Validation and Business Logic",
    section: "V2.2 Input Validation"
  },
  // V3 Web Frontend Security
  {
    id: "3.1.1",
    description: "Verify that application documentation states the expected security features that browsers using the application must support (such as HTTPS, HTTP Strict Transport Security (HSTS), Content Security Policy (CSP), and other relevant HTTP security mechanisms). It must also define how the application must behave when some of these features are not available (such as warning the user or blocking access).",
    level: 3,
    chapter: "V3 Web Frontend Security",
    section: "V3.1 Web Frontend Security Documentation"
  },
  {
    id: "3.2.1",
    description: "Verify that security controls are in place to prevent browsers from rendering content or functionality in HTTP responses in an incorrect context (e.g., when an API, a user-uploaded file or other resource is requested directly). Possible controls could include: not serving the content unless HTTP request header fields (such as Sec-Fetch-*) indicate it is the correct context, using the sandbox directive of the Content-Security-Policy header field or using the attachment disposition type in the Content-Disposition header field.",
    level: 1,
    chapter: "V3 Web Frontend Security",
    section: "V3.2 Unintended Content Interpretation"
  },
  {
    id: "3.3.1",
    description: "Verify that cookies have the 'Secure' attribute set, and if the '__Host-' prefix is not used for the cookie name, the '__Secure-' prefix must be used for the cookie name.",
    level: 1,
    chapter: "V3 Web Frontend Security",
    section: "V3.3 Cookie Setup"
  },
  // V4 API and Web Service
  {
    id: "4.1.1",
    description: "Verify that every HTTP response with a message body contains a Content-Type header field that matches the actual content of the response, including the charset parameter to specify safe character encoding (e.g., UTF-8, ISO-8859-1) according to IANA Media Types, such as \"text/\", \"/+xml\" and \"/xml\".",
    level: 1,
    chapter: "V4 API and Web Service",
    section: "V4.1 Generic Web Service Security"
  },
  {
    id: "4.1.2",
    description: "Verify that only user-facing endpoints (intended for manual web-browser access) automatically redirect from HTTP to HTTPS, while other services or endpoints do not implement transparent redirects. This is to avoid a situation where a client is erroneously sending unencrypted HTTP requests, but since the requests are being automatically redirected to HTTPS, the leakage of sensitive data goes undiscovered.",
    level: 2,
    chapter: "V4 API and Web Service",
    section: "V4.1 Generic Web Service Security"
  },
  // V5 File Handling
  {
    id: "5.2.1",
    description: "Verify that the application will only accept files of a size which it can process without causing a loss of performance or a denial of service attack.",
    level: 1,
    chapter: "V5 File Handling",
    section: "V5.2 File Upload and Content"
  },
  {
    id: "5.2.2",
    description: "Verify that when the application accepts a file, either on its own or within an archive such as a zip file, it checks if the file extension matches an expected file extension and validates that the contents correspond to the type represented by the extension. This includes, but is not limited to, checking the initial 'magic bytes', performing image re-writing, and using specialized libraries for file content validation. For L1, this can focus just on files which are used to make specific business or security decisions. For L2 and up, this must apply to all files being accepted.",
    level: 1,
    chapter: "V5 File Handling",
    section: "V5.2 File Upload and Content"
  },
  {
    id: "5.3.1",
    description: "Verify that files uploaded or generated by untrusted input and stored in a public folder, are not executed as server-side program code when accessed directly with an HTTP request.",
    level: 1,
    chapter: "V5 File Handling",
    section: "V5.3 File Storage"
  },
  {
    id: "5.3.2",
    description: "Verify that when the application creates file paths for file operations, instead of user-submitted filenames, it uses internally generated or trusted data, or if user-submitted filenames or file metadata must be used, strict validation and sanitization must be applied. This is to protect against path traversal, local or remote file inclusion (LFI, RFI), and server-side request forgery (SSRF) attacks.",
    level: 1,
    chapter: "V5 File Handling",
    section: "V5.3 File Storage"
  },
  // V6 Authentication
  {
    id: "6.1.1",
    description: "Verify that application documentation defines how controls such as rate limiting, anti-automation, and adaptive response, are used to defend against attacks such as credential stuffing and password brute force. The documentation must make clear how these controls are configured and prevent malicious account lockout.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.1 Authentication Documentation"
  },
  {
    id: "6.2.1",
    description: "Verify that user set passwords are at least 8 characters in length although a minimum of 15 characters is strongly recommended.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.2",
    description: "Verify that users can change their password.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.3",
    description: "Verify that password change functionality requires the user's current and new password.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.4",
    description: "Verify that passwords submitted during account registration or password change are checked against an available set of, at least, the top 3000 passwords which match the application's password policy, e.g. minimum length.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.5",
    description: "Verify that passwords of any composition can be used, without rules limiting the type of characters permitted. There must be no requirement for a minimum number of upper or lower case characters, numbers, or special characters.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.6",
    description: "Verify that password input fields use type=password to mask the entry. Applications may allow the user to temporarily view the entire masked password, or the last typed character of the password.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.7",
    description: "Verify that \"paste\" functionality, browser password helpers, and external password managers are permitted.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.2.8",
    description: "Verify that the application verifies the user's password exactly as received from the user, without any modifications such as truncation or case transformation.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.2 Password Security"
  },
  {
    id: "6.3.1",
    description: "Verify that controls to prevent attacks such as credential stuffing and password brute force are implemented according to the application's security documentation.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.3 General Authentication Security"
  },
  {
    id: "6.3.2",
    description: "Verify that default user accounts (e.g., \"root\", \"admin\", or \"sa\") are not present in the application or are disabled.",
    level: 1,
    chapter: "V6 Authentication",
    section: "V6.3 General Authentication Security"
  },
  // V7 Session Management
  {
    id: "7.2.1",
    description: "Verify that the application performs all session token verification using a trusted, backend service.",
    level: 1,
    chapter: "V7 Session Management",
    section: "V7.2 Fundamental Session Management Security"
  },
  {
    id: "7.2.2",
    description: "Verify that the application uses either self-contained or reference tokens that are dynamically generated for session management, i.e. not using static API secrets and keys.",
    level: 1,
    chapter: "V7 Session Management",
    section: "V7.2 Fundamental Session Management Security"
  },
  {
    id: "7.2.3",
    description: "Verify that if reference tokens are used to represent user sessions, they are unique and generated using a cryptographically secure pseudo-random number generator (CSPRNG) and possess at least 128 bits of entropy.",
    level: 1,
    chapter: "V7 Session Management",
    section: "V7.2 Fundamental Session Management Security"
  },
  {
    id: "7.2.4",
    description: "Verify that the application generates a new session token on user authentication, including re-authentication, and terminates the current session token.",
    level: 1,
    chapter: "V7 Session Management",
    section: "V7.2 Fundamental Session Management Security"
  },
  // V8 Authorization
  {
    id: "8.1.1",
    description: "Verify that authorization documentation defines rules for restricting function-level and data-specific access based on consumer permissions and resource attributes.",
    level: 1,
    chapter: "V8 Authorization",
    section: "V8.1 Authorization Documentation"
  },
  {
    id: "8.2.1",
    description: "Verify that the application ensures that function-level access is restricted to consumers with explicit permissions.",
    level: 1,
    chapter: "V8 Authorization",
    section: "V8.2 General Authorization Design"
  },
  {
    id: "8.2.2",
    description: "Verify that the application ensures that data-specific access is restricted to consumers with explicit permissions to specific data items to mitigate insecure direct object reference (IDOR) and broken object level authorization (BOLA).",
    level: 1,
    chapter: "V8 Authorization",
    section: "V8.2 General Authorization Design"
  },
  // V9 Self-contained Tokens
  {
    id: "9.1.1",
    description: "Verify that self-contained tokens are validated using their digital signature or MAC to protect against tampering before accepting the token's contents.",
    level: 1,
    chapter: "V9 Self-contained Tokens",
    section: "V9.1 Token source and integrity"
  },
  {
    id: "9.2.1",
    description: "Verify that, if a validity time span is present in the token data, the token and its content are accepted only if the verification time is within this validity time span. For example, for JWTs, the claims 'nbf' and 'exp' must be verified.",
    level: 1,
    chapter: "V9 Self-contained Tokens",
    section: "V9.2 Token content"
  },
  // V10 OAuth and OIDC
  {
    id: "10.4.1",
    description: "Verify that the authorization server validates redirect URIs based on a client-specific allowlist of pre-registered URIs using exact string comparison.",
    level: 1,
    chapter: "V10 OAuth and OIDC",
    section: "V10.4 OAuth Authorization Server"
  },
  // V11 Cryptography
  {
    id: "11.3.1",
    description: "Verify that insecure block modes (e.g., ECB) and weak padding schemes (e.g., PKCS#1 v1.5) are not used.",
    level: 1,
    chapter: "V11 Cryptography",
    section: "V11.3 Encryption Algorithms"
  },
  {
    id: "11.3.2",
    description: "Verify that only approved ciphers and modes such as AES with GCM are used.",
    level: 1,
    chapter: "V11 Cryptography",
    section: "V11.3 Encryption Algorithms"
  },
  {
    id: "11.4.1",
    description: "Verify that only approved hash functions are used for general cryptographic use cases, including digital signatures, HMAC, KDF, and random bit generation. Disallowed hash functions, such as MD5, must not be used for any cryptographic purpose.",
    level: 1,
    chapter: "V11 Cryptography",
    section: "V11.4 Hashing and Hash-based Functions"
  },
  // V12 Secure Communication
  {
    id: "12.1.1",
    description: "Verify that only the latest recommended versions of the TLS protocol are enabled, such as TLS 1.2 and TLS 1.3. The latest version of the TLS protocol must be the preferred option.",
    level: 1,
    chapter: "V12 Secure Communication",
    section: "V12.1 General TLS Security Guidance"
  },
  {
    id: "12.2.1",
    description: "Verify that TLS is used for all connectivity between a client and external facing, HTTP-based services, and does not fall back to insecure or unencrypted communications.",
    level: 1,
    chapter: "V12 Secure Communication",
    section: "V12.2 HTTPS Communication with External Facing Services"
  },
  // V13 Configuration
  {
    id: "13.4.1",
    description: "Verify that the application is deployed either without any source control metadata, including the .git or .svn folders, or in a way that these folders are inaccessible both externally and to the application itself.",
    level: 1,
    chapter: "V13 Configuration",
    section: "V13.4 Unintended Information Leakage"
  },
  // V14 Data Protection
  {
    id: "14.2.1",
    description: "Verify that sensitive data is only sent to the server in the HTTP message body or header fields, and that the URL and query string do not contain sensitive information, such as an API key or session token.",
    level: 1,
    chapter: "V14 Data Protection",
    section: "V14.2 General Data Protection"
  },
  // V15 Secure Coding
  {
    id: "15.1.1",
    description: "Verify that application documentation defines risk based remediation time frames for 3rd party component versions with vulnerabilities and for updating libraries in general, to minimize the risk from these components.",
    level: 1,
    chapter: "V15 Secure Coding and Architecture",
    section: "V15.1 Secure Coding and Architecture Documentation"
  },
  {
    id: "15.2.1",
    description: "Verify that the application only contains components which have not breached the documented update and remediation time frames.",
    level: 1,
    chapter: "V15 Secure Coding and Architecture",
    section: "V15.2 Security Architecture and Dependencies"
  },
  {
    id: "15.3.1",
    description: "Verify that the application only returns the required subset of fields from a data object. For example, it should not return an entire data object, as some individual fields should not be accessible to users.",
    level: 1,
    chapter: "V15 Secure Coding and Architecture",
    section: "V15.3 Defensive Coding"
  },
  // V16 Security Logging and Error Handling
  {
    id: "16.1.1",
    description: "Verify that an inventory exists documenting the logging performed at each layer of the application's technology stack, what events are being logged, log formats, where that logging is stored, how it is used, how access to it is controlled, and for how long logs are kept.",
    level: 2,
    chapter: "V16 Security Logging and Error Handling",
    section: "V16.1 Security Logging Documentation"
  },
  {
    id: "16.2.1",
    description: "Verify that each log entry includes necessary metadata (such as when, where, who, what) that would allow for a detailed investigation of the timeline when an event happens.",
    level: 2,
    chapter: "V16 Security Logging and Error Handling",
    section: "V16.2 General Logging"
  },
  {
    id: "16.3.1",
    description: "Verify that all authentication operations are logged, including successful and unsuccessful attempts. Additional metadata, such as the type of authentication or factors used, should also be collected.",
    level: 2,
    chapter: "V16 Security Logging and Error Handling",
    section: "V16.3 Security Events"
  },
  {
    id: "16.4.1",
    description: "Verify that all logging components appropriately encode data to prevent log injection.",
    level: 2,
    chapter: "V16 Security Logging and Error Handling",
    section: "V16.4 Log Protection"
  },
  {
    id: "16.5.1",
    description: "Verify that a generic message is returned to the consumer when an unexpected or security-sensitive error occurs, ensuring no exposure of sensitive internal system data such as stack traces, queries, secret keys, and tokens.",
    level: 2,
    chapter: "V16 Security Logging and Error Handling",
    section: "V16.5 Error Handling"
  }
];
