const quizQuestions = [
  {
    id: 1,
    question: "What does SPF stand for in the context of email security?",
    options: [
      "Sender Policy Framework",
      "Secure Protocol Finder",
      "Sender Protection Feature",
      "System Policy Format"
    ],
    answer: 0,
    explanation: "SPF (Sender Policy Framework) is an email authentication method designed to detect forging sender addresses during the delivery of the email."
  },
  {
    id: 2,
    question: "Which DNS record type is used to publish SPF information?",
    options: [
      "MX",
      "TXT",
      "CNAME",
      "A"
    ],
    answer: 1,
    explanation: "SPF records are published as DNS TXT (text) records."
  },
  {
    id: 3,
    question: "What is the primary purpose of DKIM in email communication?",
    options: [
      "To encrypt the entire email transmission",
      "To verify that the email content has not been tampered with in transit",
      "To block emails containing malicious attachments",
      "To automatically route spam emails to the trash folder"
    ],
    answer: 1,
    explanation: "DKIM (DomainKeys Identified Mail) uses cryptographic signatures to verify that an email message was sent by the domain owner and has not been altered."
  },
  {
    id: 4,
    question: "Which cryptographic method is used by DKIM for signing emails?",
    options: [
      "Symmetric cryptography",
      "Asymmetric cryptography (Public/Private key pair)",
      "Hashing algorithms without keys",
      "One-time pads"
    ],
    answer: 1,
    explanation: "DKIM uses asymmetric cryptography where the sender signs with a private key and the recipient verifies with a public key obtained from DNS."
  },
  {
    id: 5,
    question: "What does DMARC stand for?",
    options: [
      "Domain Message Authentication, Reporting, and Conformance",
      "Direct Mail Authorization, Routing, and Control",
      "Domainkeys-based Mail Anti-spoofing and Routing Policy",
      "Database Management and Archive Reporting Center"
    ],
    answer: 0,
    explanation: "Domain-based Message Authentication, Reporting, and Conformance. It aligns SPF and DKIM mechanisms."
  },
  {
    id: 6,
    question: "What is the main role of a DMARC policy?",
    options: [
      "It specifies how the receiver should handle emails that fail SPF or DKIM checks",
      "It encrypts the connection between email clients and servers",
      "It acts as a firewall for incoming server ports",
      "It limits the size of email attachments"
    ],
    answer: 0,
    explanation: "DMARC allows domain owners to instruct receivers (like Gmail or Yahoo) on how to handle emails that fail SPF or DKIM checks (e.g., none, quarantine, or reject)."
  },
  {
    id: 7,
    question: "If a DMARC policy is set to 'p=reject', what happens to emails failing validation?",
    options: [
      "They are delivered normally but marked as suspicious",
      "They are blocked entirely and not delivered to the recipient",
      "They are moved to the spam/quarantine folder",
      "They are redirected to the sender's inbox"
    ],
    answer: 1,
    explanation: "The 'p=reject' policy instructs receiving servers to completely block and reject delivery of emails failing validation."
  },
  {
    id: 8,
    question: "What is spear phishing?",
    options: [
      "A phishing attack targeted at a specific individual or organization",
      "A broad phishing campaign sent to millions of random users",
      "A physical attack involving hardware interception",
      "An automated botnet attack on web servers"
    ],
    answer: 0,
    explanation: "Spear phishing is highly targeted, using personalized information to trick a specific individual or organization."
  },
  {
    id: 9,
    question: "How does Whaling differ from standard phishing?",
    options: [
      "It targets high-profile executives or individuals with high authority",
      "It uses underwater acoustic channels to intercept data",
      "It only targets financial institutions",
      "It relies exclusively on malicious attachments"
    ],
    answer: 0,
    explanation: "Whaling is a specific type of spear phishing aimed at high-level executives like CEOs, CFOs, or government officials."
  },
  {
    id: 10,
    question: "What is Smishing?",
    options: [
      "Phishing conducted via Short Message Service (SMS) text messages",
      "Phishing conducted through voice phone calls",
      "Phishing using malicious QR codes",
      "Interception of smart home devices"
    ],
    answer: 0,
    explanation: "Smishing combines 'SMS' and 'phishing' to describe fraudulent messages sent via text message."
  },
  {
    id: 11,
    question: "What is Vishing?",
    options: [
      "Voice-based phishing conducted over telephone calls",
      "Video-based phishing using deepfakes",
      "Virtual reality phishing environments",
      "Vector-based malicious document payloads"
    ],
    answer: 0,
    explanation: "Vishing is voice phishing, where attackers use phone calls to trick victims into giving up sensitive information."
  },
  {
    id: 12,
    question: "Which of the following is a key indicator of a phishing email?",
    options: [
      "A generic greeting like 'Dear Customer' paired with urgent requests",
      "An email addressing you by your full, correct legal name",
      "A sender domain that matches the official website exactly",
      "The absence of external links or attachments"
    ],
    answer: 0,
    explanation: "Phishing emails often use generic greetings because they are sent in bulk, and combine this with urgency to force quick, unthinking actions."
  },
  {
    id: 13,
    question: "What is lookalike domain spoofing?",
    options: [
      "Registering a domain name very similar to a target brand, like 'paypa1.com'",
      "Hacking the actual DNS servers of the target brand",
      "Sending an email from a random domain but changing the display name only",
      "Stealing the SSL certificate of the target domain"
    ],
    answer: 0,
    explanation: "Lookalike domain spoofing involves registering domains with slight spelling differences (homoglyphs or typos) to deceive recipients."
  },
  {
    id: 14,
    question: "What is display name spoofing?",
    options: [
      "Modifying the visible 'From' name while leaving the underlying email address different",
      "Changing the local computer name to spoof servers",
      "Altering the CSS styles of a web form to hide input fields",
      "Spoofing the DNS server name in a local router"
    ],
    answer: 0,
    explanation: "Display name spoofing exploits the behavior of mail clients that display the friendly name (e.g., 'CEO Name') prominently while hiding the actual email address."
  },
  {
    id: 15,
    question: "Why do phishers use urgent language like 'Act Now or Your Account Will Be Suspended'?",
    options: [
      "To bypass security filters that check for long emails",
      "To trigger emotional, hasty decisions, bypassing analytical thinking",
      "To comply with legal email regulations",
      "To speed up the speed of internet routing"
    ],
    answer: 1,
    explanation: "Creating urgency bypasses rational analysis and prompts victims to act before verifying the legitimacy of the request."
  },
  {
    id: 16,
    question: "Which of the following is considered a multi-factor authentication (MFA) factor?",
    options: [
      "Something you know, something you have, or something you are",
      "A complex password combined with a simple password",
      "An email address combined with a security question",
      "Multiple password hints stored on your local drive"
    ],
    answer: 0,
    explanation: "MFA factors are defined as Knowledge (something you know), Possession (something you have), and Inherence (something you are, like biometrics)."
  },
  {
    id: 17,
    question: "What is a major vulnerability of SMS-based Multi-Factor Authentication?",
    options: [
      "SIM swapping attacks where attackers redirect text messages to their own device",
      "It requires expensive specialized hardware readers",
      "It does not work on mobile phones",
      "It requires internet access at all times"
    ],
    answer: 0,
    explanation: "SMS-based MFA is vulnerable to SIM swapping, where an attacker tricks a carrier into porting the victim's number to a new SIM card."
  },
  {
    id: 18,
    question: "Which MFA method is generally considered most secure against phishing?",
    options: [
      "FIDO2/WebAuthn Hardware security keys (like YubiKey)",
      "SMS text verification codes",
      "Security questions about your first pet",
      "Email-based verification codes"
    ],
    answer: 0,
    explanation: "Hardware security keys (FIDO2/WebAuthn) bind credentials to the specific origin domain, making them highly resistant to man-in-the-middle phishing."
  },
  {
    id: 19,
    question: "What is the danger of clicking on short URLs (e.g., bit.ly) in unsolicited emails?",
    options: [
      "They hide the actual destination URL, which could lead to a malicious site",
      "They always infect the computer immediately upon display",
      "They bypass local operating system firewalls automatically",
      "They disable the security patches of your browser"
    ],
    answer: 0,
    explanation: "Short URLs mask the destination, meaning users cannot inspect the domain name for signs of phishing before clicking."
  },
  {
    id: 20,
    question: "How should you verify the legitimacy of an urgent security email from your bank?",
    options: [
      "Contact the bank directly using a phone number from their official website",
      "Reply directly to the email asking if it is real",
      "Click the link inside the email to see if it looks professional",
      "Search for the email subject line on social media"
    ],
    answer: 0,
    explanation: "Out-of-band verification using known, trusted contact details is the safest way to verify suspicious notices."
  },
  {
    id: 21,
    question: "What is a watering hole attack?",
    options: [
      "Infecting a website frequently visited by a specific group of users",
      "Flooding a target server with bogus UDP traffic",
      "Sending physical USB drives to an office building",
      "Spoofing the DNS server of a public coffee shop"
    ],
    answer: 0,
    explanation: "A watering hole attack targets sites that members of a specific organization or demographic frequently visit, infecting those sites with malware."
  },
  {
    id: 22,
    question: "What is Business Email Compromise (BEC)?",
    options: [
      "A scam targeting businesses where attackers spoof or compromise corporate email accounts",
      "A hardware failure in a business's local mail server",
      "The theft of physical servers from a datacenter",
      "The unauthorized sending of marketing emails to competitors"
    ],
    answer: 0,
    explanation: "BEC involves impersonating executives or trusted partners to trick employees into executing wire transfers or sharing sensitive data."
  },
  {
    id: 23,
    question: "Which of the following describes a double extension attack in attachments?",
    options: [
      "Naming a file 'invoice.pdf.exe' to hide the executable extension",
      "Compressing a file twice using zip and rar formats",
      "Using two different programming languages in a single script",
      "Sending the same file as two separate email attachments"
    ],
    answer: 0,
    explanation: "Attackers name files with double extensions, relying on OS configurations that hide known extensions to make '.exe' files look like '.pdf'."
  },
  {
    id: 24,
    question: "Why are macro-enabled Office documents (.docm, .xlsm) dangerous?",
    options: [
      "They can contain embedded scripts that download and run malware when opened",
      "They consume massive amounts of system memory, crashing the computer",
      "They automatically block security software from updates",
      "They upload the user's registry database directly to public servers"
    ],
    answer: 0,
    explanation: "Macros can execute arbitrary code on the host machine, which attackers exploit to download and install payloads like ransomware."
  },
  {
    id: 25,
    question: "What is a homoglyph attack?",
    options: [
      "Using character lookalikes from other alphabets, like Cyrillic 'а' instead of Latin 'a'",
      "Sending emails that contain only image attachments",
      "Creating fake SSL certificates with different root authorities",
      "Attacking routers via specialized network packets"
    ],
    answer: 0,
    explanation: "Homoglyph attacks use letters from different alphabets that look identical to deceive users in domain names."
  },
  {
    id: 26,
    question: "What is DMARC alignment?",
    options: [
      "Ensuring the domain in the visible 'From' header matches the domain authenticated by SPF or DKIM",
      "Aligning the text of the email message with the company logo",
      "Making sure the email server time matches NTP servers exactly",
      "Ensuring the email subject line matches the body text"
    ],
    answer: 0,
    explanation: "DMARC alignment requires that the domain seen by the recipient (in the From header) matches the domain validated by SPF and/or DKIM."
  },
  {
    id: 27,
    question: "What does the DKIM 'd=' tag represent in an email header?",
    options: [
      "The signing domain",
      "The date the email was generated",
      "The delivery path identifier",
      "The security status level"
    ],
    answer: 0,
    explanation: "The 'd=' tag in a DKIM-Signature header specifies the domain that signed the email and holds the public key."
  },
  {
    id: 28,
    question: "What does the DKIM 's=' tag represent?",
    options: [
      "The selector used to find the specific DKIM public key in DNS",
      "The signature algorithm identifier",
      "The subject match validation key",
      "The spam score assigned by the sending server"
    ],
    answer: 0,
    explanation: "The selector 's=' distinguishes between different DKIM keys published by the same domain."
  },
  {
    id: 29,
    question: "What is the purpose of the SPF 'all' mechanism at the end of a record?",
    options: [
      "It defines the default action to take if a sender does not match the list",
      "It allows all domains to send email on behalf of the domain",
      "It logs all emails sent to a central security server",
      "It indicates that all mechanisms must pass simultaneously"
    ],
    answer: 0,
    explanation: "The 'all' mechanism specifies the rule for handling any sender IP address not explicitly listed earlier in the SPF record."
  },
  {
    id: 30,
    question: "What does '-all' mean in an SPF record?",
    options: [
      "Fail: Reject any sender that does not match the listed rules",
      "SoftFail: Mark non-matching senders as suspicious but deliver them",
      "Neutral: Perform no verification checks on non-matching senders",
      "Pass: Allow any sender regardless of the rules"
    ],
    answer: 0,
    explanation: "'-all' indicates a hard fail, telling receiving servers to reject emails from IPs not defined in the SPF record."
  },
  {
    id: 31,
    question: "What does '~all' mean in an SPF record?",
    options: [
      "SoftFail: Flag non-matching senders as suspicious but do not reject",
      "HardFail: Reject any non-matching email immediately",
      "Neutral: Do not take any specific policy action",
      "Allow: Treat non-matching emails as fully authenticated"
    ],
    answer: 0,
    explanation: "'~all' is a soft fail, suggesting the email is likely suspicious but allowing delivery to spam or quarantine folders instead of a hard reject."
  },
  {
    id: 32,
    question: "What is the maximum number of DNS lookups allowed in a single SPF validation?",
    options: [
      "10",
      "5",
      "25",
      "Unlimited"
    ],
    answer: 0,
    explanation: "To prevent Denial of Service (DoS) attacks on DNS systems, the SPF specification limits DNS lookups to a maximum of 10."
  },
  {
    id: 33,
    question: "Which of the following is a classic indicator of a credential harvesting page?",
    options: [
      "A login page with a URL that does not match the service provider's domain",
      "A login page that requires a username and password",
      "A login page that uses HTTPS with a valid certificate",
      "A login page that includes a password reset link"
    ],
    answer: 0,
    explanation: "Credential harvesters replicate login UIs but host them on lookalike or compromised domains controlled by attackers."
  },
  {
    id: 34,
    question: "What is an Indicator of Compromise (IoC)?",
    options: [
      "A piece of digital evidence suggesting a system or network has been breached",
      "An automated alert warning that software updates are pending",
      "A metric showing high CPU usage during normal business hours",
      "A score indicating how well employees performed on security tests"
    ],
    answer: 0,
    explanation: "IoCs include malicious IPs, domains, file hashes, and registry keys that indicate a security incident has occurred."
  },
  {
    id: 35,
    question: "What is the primary goal of Threat Intelligence?",
    options: [
      "To collect, analyze, and use information about cyber threats to protect assets",
      "To write complex software to replace antivirus scanners",
      "To automatically configure client firewalls without human review",
      "To monitor employee productivity and web browsing history"
    ],
    answer: 0,
    explanation: "Threat intelligence provides actionable context regarding threat actors, campaigns, vectors, and targets to enable proactive defense."
  },
  {
    id: 36,
    question: "Which term refers to an attacker sitting between a client and a server, intercepting credentials?",
    options: [
      "Man-in-the-Middle (MitM)",
      "Denial of Service (DoS)",
      "SQL Injection (SQLi)",
      "Cross-Site Scripting (XSS)"
    ],
    answer: 0,
    explanation: "MitM attacks occur when an attacker intercepts, relays, and alters communication between two parties who believe they are communicating directly."
  },
  {
    id: 37,
    question: "What is MFA Fatigue (MFA Prompt Bombing)?",
    options: [
      "Flooding a user with MFA prompts until they accidentally or out of frustration approve one",
      "A user forgetting their MFA token at home",
      "A server crashing due to too many login requests",
      "The psychological stress of remembering multiple passwords"
    ],
    answer: 0,
    explanation: "MFA fatigue attacks involve sending numerous push notifications to a target until they click 'Approve' to stop the alerts."
  },
  {
    id: 38,
    question: "What is a QR code phishing attack called?",
    options: [
      "Quishing",
      "Smishing",
      "Vishing",
      "Qrashing"
    ],
    answer: 0,
    explanation: "Quishing is phishing using QR codes that redirect victims to malicious credential-harvesting websites."
  },
  {
    id: 39,
    question: "Which of the following is a safe practice when dealing with QR codes in emails?",
    options: [
      "Inspect the decoded URL carefully before opening the link",
      "Scan every QR code received to see what it is",
      "Assume the QR code is safe if it is sent from a known brand logo",
      "Trust the QR code if it is embedded in a PDF attachment"
    ],
    answer: 0,
    explanation: "Always check the domain name and query parameters of the scanned URL before interacting with the page."
  },
  {
    id: 40,
    question: "What is a drive-by download?",
    options: [
      "Malware downloaded automatically to a user's device without their consent when visiting a site",
      "Downloading files while connected to a cellular network inside a car",
      "Using a high-speed torrent client to download security updates",
      "Sending files directly between two devices using Bluetooth"
    ],
    answer: 0,
    explanation: "Drive-by downloads exploit browser or plugin vulnerabilities to execute code and install malware simply by visiting an infected page."
  },
  {
    id: 41,
    question: "Why should you avoid using public Wi-Fi networks for financial transactions?",
    options: [
      "They are vulnerable to eavesdropping and Man-in-the-Middle attacks",
      "They have slower download speeds that disrupt transactions",
      "They charge high fees for connecting to banking sites",
      "They automatically block secure HTTPS traffic"
    ],
    answer: 0,
    explanation: "Public Wi-Fi networks are often unencrypted or spoofed, allowing attackers to sniff data or redirect users to phishing sites."
  },
  {
    id: 42,
    question: "What is a rogue access point?",
    options: [
      "An unauthorized wireless access point set up on a network without permission",
      "A router that has been damaged by electrical surges",
      "A public DNS server that returns incorrect IP mappings",
      "A firewall port configured to allow outbound traffic"
    ],
    answer: 0,
    explanation: "Rogue access points can bypass company security configurations and act as a gateway for attackers to intercept internal traffic."
  },
  {
    id: 43,
    question: "What is the purpose of a Virtual Private Network (VPN)?",
    options: [
      "To create an encrypted tunnel for data transmission across public networks",
      "To accelerate local internet speeds by bypassing server queues",
      "To clean malware files from a local hard drive automatically",
      "To store backup files in a secure physical location"
    ],
    answer: 0,
    explanation: "A VPN encrypts internet traffic and hides your IP address, protecting your data from interception on untrusted networks."
  },
  {
    id: 44,
    question: "Which protocol is indicated by 'https://' in a URL?",
    options: [
      "Hypertext Transfer Protocol Secure",
      "High-speed Transport Protocol Socket",
      "Hyperlink Text Processing System",
      "Hosted Transfer Port Security"
    ],
    answer: 0,
    explanation: "HTTPS encrypts the communication channel between a web browser and a website to ensure data confidentiality and integrity."
  },
  {
    id: 45,
    question: "Does having a green padlock or HTTPS lock icon mean a website is 100% safe and not a phishing site?",
    options: [
      "No, it only means the traffic is encrypted; phishers can easily obtain SSL certificates",
      "Yes, only legitimate businesses can obtain SSL certificates",
      "Yes, the padlock indicates the content of the site has been scanned for malware",
      "No, it indicates that the site is hosted on a government server"
    ],
    answer: 0,
    explanation: "Encryption (HTTPS) only protects traffic in transit. Anyone can obtain a free SSL certificate, and most phishing sites use HTTPS today."
  },
  {
    id: 46,
    question: "What is ransomware?",
    options: [
      "Malware that encrypts files and demands payment to restore access",
      "Software that displays annoying pop-up advertisements",
      "A tool used to scan local networks for open ports",
      "A script that runs cryptocurrency mining in the background"
    ],
    answer: 0,
    explanation: "Ransomware locks files and system systems, requiring a decryption key that attackers promise to supply only upon ransom payment."
  },
  {
    id: 47,
    question: "What is the best defense against ransomware data loss?",
    options: [
      "Maintaining offline, regular, and verified backups",
      "Installing multiple antivirus programs on one computer",
      "Using complex passwords for all user accounts",
      "Paying the ransom demand immediately"
    ],
    answer: 0,
    explanation: "Offline backups prevent ransomware from accessing and encrypting backup copies, allowing recovery without paying attackers."
  },
  {
    id: 48,
    question: "What is social engineering?",
    options: [
      "Manipulating people into performing actions or divesting confidential information",
      "Writing code that complies with social media APIs",
      "Organizing IT staff into collaborative workgroups",
      "Designing database schemas for social networking sites"
    ],
    answer: 0,
    explanation: "Social engineering relies on human psychology (trust, fear, greed, curiosity) to bypass technological security controls."
  },
  {
    id: 49,
    question: "What is Pretexting?",
    options: [
      "Creating a fabricated scenario (pretext) to persuade a victim to leak information",
      "Sending text messages before initiating a voice call",
      "Pre-compiling scripts to test system response times",
      "Encrypting configuration files before a system update"
    ],
    answer: 0,
    explanation: "Pretexting involves a pre-planned story or identity to establish trust and extract info."
  },
  {
    id: 50,
    question: "What is Baiting?",
    options: [
      "Leaving malware-infected physical media (like a USB drive) where a victim will find and use it",
      "Sending emails containing links to fake retail discounts",
      "Flooding a user's screen with fake alerts until they call support",
      "Offering money in exchange for passwords during surveys"
    ],
    answer: 0,
    explanation: "Baiting exploits curiosity or greed by using physical media or promises of rewards to compromise systems."
  },
  {
    id: 51,
    question: "What is Quid Pro Quo in social engineering?",
    options: [
      "Offering a service or benefit in exchange for information or access",
      "Using cryptographic hashes to verify message authenticity",
      "Spoofing the IP address of an internal DNS server",
      "Creating two separate phishing sites to compare conversion rates"
    ],
    answer: 0,
    explanation: "Quid Pro Quo ('something for something') involves scams like impersonating IT support to 'fix' a system, in exchange for login details."
  },
  {
    id: 52,
    question: "What is Tailgating (Piggybacking)?",
    options: [
      "Following an authorized person into a restricted physical area without scanning credentials",
      "Sending follow-up emails immediately after a phishing campaign",
      "Using someone else's IP address to browse public sites",
      "Installing background modules behind normal software packages"
    ],
    answer: 0,
    explanation: "Tailgating is a physical security breach where an unauthorized person gains physical entry by closely following an authorized employee."
  },
  {
    id: 53,
    question: "What is shoulder surfing?",
    options: [
      "Looking over someone's shoulder to steal credentials, PINs, or sensitive data",
      "Intercepting signals from wireless routers using directional antennas",
      "Using secondary monitors to view multiple projects",
      "Scanning internet forums for leaked company secrets"
    ],
    answer: 0,
    explanation: "Shoulder surfing involves physically watching a victim input sensitive data."
  },
  {
    id: 54,
    question: "Why is reuse of the same password across multiple websites highly dangerous?",
    options: [
      "If one website is breached, attackers can use the leaked password to access other accounts",
      "It causes database index issues on client web browsers",
      "It makes the password easier for local computers to decrypt",
      "It triggers security alerts on corporate email servers"
    ],
    answer: 0,
    explanation: "Credential stuffing attacks rely on reusing compromised credentials from one site against other services."
  },
  {
    id: 55,
    question: "What is a password manager?",
    options: [
      "A software application that generates, stores, and encrypts unique passwords",
      "An spreadsheet containing plain-text passwords stored locally",
      "A database administrator who oversees company passwords",
      "An automated tool that updates all user passwords monthly"
    ],
    answer: 0,
    explanation: "Password managers store encrypted credentials, generating strong, unique passwords for every site to prevent reuse hazards."
  },
  {
    id: 56,
    question: "Which of the following makes a password most secure?",
    options: [
      "Length (e.g., a long passphrase of random words)",
      "Using your birth date with a single capital letter",
      "Replacing 'e' with '3' in a short dictionary word",
      "Writing a complex string and changing it every single week"
    ],
    answer: 0,
    explanation: "Password length is the primary factor against brute force. Random passphrases are long and memorable."
  },
  {
    id: 57,
    question: "What is a zero-day vulnerability?",
    options: [
      "A software vulnerability that is unknown to the vendor and has no patch available",
      "A vulnerability that takes zero days to patch once discovered",
      "A security flaw that has existed for exactly zero hours",
      "A bug that causes systems to restart when dates are calculated"
    ],
    answer: 0,
    explanation: "Zero-days represent flaws exploited before developers are aware of them or have released an update to remediate them."
  },
  {
    id: 58,
    question: "What is patch management?",
    options: [
      "The process of acquiring, testing, and installing software updates and security fixes",
      "Designing graphics to represent network infrastructure layouts",
      "Organizing files on local disks to free up memory blocks",
      "Reviewing developer code for naming consistency"
    ],
    answer: 0,
    explanation: "Regular patching fixes known security vulnerabilities, preventing attackers from exploiting them."
  },
  {
    id: 59,
    question: "What is a honeypot?",
    options: [
      "A decoy computer system intended to mimic likely targets of cyberattacks",
      "A malware payload designed to capture keystrokes on client devices",
      "A secure server used to store highly sensitive financial records",
      "A web development tool used to style login pages"
    ],
    answer: 0,
    explanation: "Honeypots attract attackers, allowing defenders to analyze threat behavior and detect intrusion attempts early."
  },
  {
    id: 60,
    question: "What is DNS spoofing (DNS cache poisoning)?",
    options: [
      "Altering DNS records to redirect users to a fraudulent website controlled by an attacker",
      "Registering domain names that contain profanity",
      "Sending high numbers of UDP requests to block a DNS server",
      "Changing the local host file on a user's computer only"
    ],
    answer: 0,
    explanation: "DNS spoofing intercepts DNS requests and returns incorrect IP mappings, sending traffic to phishing or malware sites."
  },
  {
    id: 61,
    question: "What is the role of a firewall?",
    options: [
      "To monitor and filter incoming and outgoing network traffic based on rules",
      "To prevent physical servers from overheating inside a datacenter",
      "To encrypt data stored on local computer hard drives",
      "To block emails containing specific subject keywords"
    ],
    answer: 0,
    explanation: "Firewalls establish a barrier between secured internal networks and untrusted external networks."
  },
  {
    id: 62,
    question: "What is an Intrusion Detection System (IDS)?",
    options: [
      "A device or software application that monitors a network for malicious activity",
      "A physical lock installed on server room doors",
      "A protocol that encrypts email routing headers",
      "A tool used to scan source code for programming errors"
    ],
    answer: 0,
    explanation: "IDS systems inspect traffic and system logs, raising alerts when suspicious patterns or known attack signatures are found."
  },
  {
    id: 63,
    question: "What is an Intrusion Prevention System (IPS)?",
    options: [
      "A system that monitors network traffic and actively blocks detected threats",
      "A database containing list of banned employee IP addresses",
      "A security policy that forbids users from sharing passwords",
      "A backup server configured to take over during hardware failures"
    ],
    answer: 0,
    explanation: "Unlike IDS which only alerts, an IPS actively sits in-line to detect and drop malicious traffic or close target connections."
  },
  {
    id: 64,
    question: "What is a DDoS attack?",
    options: [
      "Distributed Denial of Service: Flooding a target with traffic from multiple sources to crash it",
      "Direct Domain Name Hijacking: Stealing domain registration credentials",
      "Double Encryption Payload: Encrypting user data with two distinct ransomware keys",
      "Data Deletion on Access: Deleting directory files when opened"
    ],
    answer: 0,
    explanation: "DDoS attacks use botnets to overwhelm web servers, causing service outages."
  },
  {
    id: 65,
    question: "What is a botnet?",
    options: [
      "A network of compromised computers controlled remotely by an attacker",
      "A software suite used to deploy automated testing frameworks",
      "A group of search engine indexing spiders",
      "A configuration of chat boxes on support sites"
    ],
    answer: 0,
    explanation: "Botnets consist of hijacked devices controlled via Command and Control servers to execute attacks."
  },
  {
    id: 66,
    question: "What is a keylogger?",
    options: [
      "Malware designed to record keystrokes typed on a keyboard",
      "A utility that organizes cryptographic key indexes",
      "A tool that tracks user active hours on systems",
      "A device that generates random physical security codes"
    ],
    answer: 0,
    explanation: "Keyloggers capture sensitive inputs like passwords, credit card numbers, and private messages, sending them to attackers."
  },
  {
    id: 67,
    question: "What is spyware?",
    options: [
      "Malware that gathers information about a user's activities without consent",
      "Software used to monitor server room temperature and power",
      "A code debugger that checks system variable modifications",
      "A tool used by developers to find duplicate functions"
    ],
    answer: 0,
    explanation: "Spyware monitors user actions, web traffic, and inputs, sending the data back to an external entity."
  },
  {
    id: 68,
    question: "What is adware?",
    options: [
      "Software that automatically displays or downloads advertising material",
      "A tool used to publish advertisements on social media networks",
      "Malware that deletes database log files to hide footprints",
      "A system that manages corporate public relationship profiles"
    ],
    answer: 0,
    explanation: "Adware generates revenue for creators by automatically showing advertisements, often compromising privacy and performance."
  },
  {
    id: 69,
    question: "What is a Trojan horse in computing?",
    options: [
      "Malicious software disguised as legitimate, harmless programs",
      "A high-speed networking cable connector",
      "An encryption algorithm based on ancient cipher formats",
      "A backup server located in another country"
    ],
    answer: 0,
    explanation: "Trojans trick users into running them by masquerading as useful tools, games, or updates, only to execute payloads once inside."
  },
  {
    id: 70,
    question: "What is a computer worm?",
    options: [
      "Self-replicating malware that spreads across networks without human intervention",
      "A physical cable insect that eats server wires",
      "A bug in the processor code that slows calculations over time",
      "A tool used to search database records for text patterns"
    ],
    answer: 0,
    explanation: "Worms exploit network vulnerabilities to copy themselves to other machines automatically."
  },
  {
    id: 71,
    question: "What is a computer virus?",
    options: [
      "Malicious code that attaches to files and requires human action to execute and spread",
      "A biological agent that contaminates clean room electronics",
      "A program that displays fake notifications about system upgrades",
      "An automated bot that crawls websites for email addresses"
    ],
    answer: 0,
    explanation: "Viruses insert their code into clean files, spreading only when users open or share the infected file or program."
  },
  {
    id: 72,
    question: "What does the principle of least privilege dictate?",
    options: [
      "Users should only have the minimum system access necessary to perform their job duties",
      "Administrative staff should have access to all user files at all times",
      "Normal users should be blocked from using external websites",
      "Password change intervals should be kept as short as possible"
    ],
    answer: 0,
    explanation: "Least privilege limits damage from accidents, bugs, or compromised credentials by minimizing access rights."
  },
  {
    id: 73,
    question: "What is data loss prevention (DLP)?",
    options: [
      "Strategies and tools used to ensure sensitive data is not leaked outside the organization",
      "The process of backing up server files to tape devices daily",
      "A hardware component that prevents hard drive platter crashes",
      "A software policy that forbids downloading web images"
    ],
    answer: 0,
    explanation: "DLP software monitors, detects, and blocks unauthorized transfers of sensitive data."
  },
  {
    id: 74,
    question: "What is data encryption at rest?",
    options: [
      "Encrypting data that is stored on physical media, such as hard drives or tapes",
      "Encrypting data while it is being transmitted over network cables",
      "Backing up data to servers that are temporarily turned off",
      "Hashing passwords before checking them in memory"
    ],
    answer: 0,
    explanation: "Encryption at rest protects stored data from access if physical drives are stolen or compromised."
  },
  {
    id: 75,
    question: "What is data encryption in transit?",
    options: [
      "Encrypting data while it travels across a network (e.g., using TLS)",
      "Encrypting data when files are copied between local folders",
      "Converting data formats before storing them on databases",
      "A backup system that updates files during off-hours"
    ],
    answer: 0,
    explanation: "Encryption in transit protects data from interception while traveling between clients and servers."
  },
  {
    id: 76,
    question: "What is a digital signature?",
    options: [
      "A mathematical technique used to validate the authenticity and integrity of a message",
      "A scanned image of a handwritten signature attached to a document",
      "A special font used to display names at the end of emails",
      "An automated watermark added to PDF documents"
    ],
    answer: 0,
    explanation: "Digital signatures use public-key cryptography to verify the author and ensure the message has not been altered."
  },
  {
    id: 77,
    question: "What is a certificate authority (CA)?",
    options: [
      "An entity that issues digital certificates to verify the ownership of public keys",
      "A government office that inspects internet service providers",
      "A software package that manages browser extension permissions",
      "A network admin responsible for local security updates"
    ],
    answer: 0,
    explanation: "CAs act as trusted third parties, validating domain identities and issuing SSL/TLS certificates."
  },
  {
    id: 78,
    question: "What is cryptojacking?",
    options: [
      "Unauthorized use of a computer's processing power to mine cryptocurrency",
      "Stealing the private key of a bitcoin wallet folder",
      "Decrypting secure corporate communication files",
      "A physical attack on cryptocurrency hardware wallets"
    ],
    answer: 0,
    explanation: "Cryptojacking scripts run in browsers or background processes, consuming CPU cycles and inflating energy bills for victims."
  },
  {
    id: 79,
    question: "What is the main danger of using a rooted or jailbroken mobile device?",
    options: [
      "It bypasses security controls, making it easier for malware to gain root access",
      "It voids the hardware warranty of the manufacturer",
      "It limits the battery life of the phone",
      "It blocks incoming cellular network calls"
    ],
    answer: 0,
    explanation: "Jailbreaking removes sandbox boundaries, allowing applications to read files and access resources that are normally locked."
  },
  {
    id: 80,
    question: "What is shadow IT?",
    options: [
      "Use of IT systems, software, or services without explicit approval from the IT department",
      "A team of security researchers who work in secret locations",
      "Backup servers that copy configurations in real time",
      "IT equipment that has been decommissioned and stored"
    ],
    answer: 0,
    explanation: "Shadow IT creates security blindspots and compliance risks."
  },
  {
    id: 81,
    question: "What is a watering hole in physical security terms?",
    options: [
      "An off-site facility where employees gather for training events",
      "A public space where employees talk about work secrets openly",
      "The main reception desk of a corporate building",
      "A secure server room that stores backup generator keys"
    ],
    answer: 1,
    explanation: "Talking about company secrets in local cafes or bars allows attackers to gather intelligence via eavesdropping."
  },
  {
    id: 82,
    question: "What is Dumpster Diving?",
    options: [
      "Searching trash for documents containing sensitive corporate or personal info",
      "Cleaning database tables to remove old transactional records",
      "A debugging technique that dumps memory contents to disk",
      "Scanning the dark web for cheap leaked accounts"
    ],
    answer: 0,
    explanation: "Dumpster diving extracts printed lists, passwords, or hardware from trash bins to assist in social engineering."
  },
  {
    id: 83,
    question: "What is the risk of keeping remote desktop protocol (RDP) ports open to the public internet?",
    options: [
      "Attackers can brute force credentials and gain direct control of systems",
      "It blocks the download of operating system patches",
      "It reduces the local network speed of the client machine",
      "It causes local monitors to flash and crash"
    ],
    answer: 0,
    explanation: "Open RDP ports are actively targeted by scanning bots trying to brute force passwords or exploit protocol bugs."
  },
  {
    id: 84,
    question: "What is credential stuffing?",
    options: [
      "Automated testing of stolen username/password pairs against multiple websites",
      "Storing physical notes with passwords in desk drawers",
      "Adding random characters to a password to make it longer",
      "Entering credentials into a database during registration"
    ],
    answer: 0,
    explanation: "Credential stuffing exploits the tendency of users to reuse passwords across multiple personal and work accounts."
  },
  {
    id: 85,
    question: "What is brute force attacking?",
    options: [
      "Systematic guessing of every possible combination to crack a password",
      "Physical theft of servers from a datacenter server rack",
      "Flooding networks with malformed ICMP packets to crash routers",
      "Using social engineering to get passwords directly"
    ],
    answer: 0,
    explanation: "Brute force attacks run through character combinations until the correct key or password is found."
  },
  {
    id: 86,
    question: "What is dictionary attacking?",
    options: [
      "Using a predefined list of words and common passwords to crack an account",
      "Searching language books for definitions of code terms",
      "Using SQL queries to extract tables from databases",
      "Intercepting router handshake frames over Wi-Fi"
    ],
    answer: 0,
    explanation: "Dictionary attacks target passwords that use simple words, names, or common variations."
  },
  {
    id: 87,
    question: "What is salting in password hashing?",
    options: [
      "Adding random data to a password before hashing to prevent rainbow table attacks",
      "Encrypting a database file with multiple distinct keys",
      "Adding special characters to user passwords during check-ins",
      "Changing the storage format of user registration records"
    ],
    answer: 0,
    explanation: "Salting ensures that identical passwords result in different hashes, stopping rainbow table attacks."
  },
  {
    id: 88,
    question: "What is a rainbow table?",
    options: [
      "A precomputed table for reversing cryptographic hash functions, usually for cracking passwords",
      "A style design framework that displays colors on charts",
      "A database containing list of verified safe IP addresses",
      "A visual representation of threat intelligence vectors"
    ],
    answer: 0,
    explanation: "Rainbow tables map hashes back to plaintext words, allowing fast cracking of unsalted password hashes."
  },
  {
    id: 90,
    question: "What is clean desk policy?",
    options: [
      "An organization rule specifying that sensitive papers and media must be locked away when not in use",
      "Wiping monitors and keyboards clean with sanitizing cloths daily",
      "A database structure cleanup rule that removes temporary files",
      "Forbidding personal items like photos on workspace desks"
    ],
    answer: 0,
    explanation: "Clean desk policies prevent visual eavesdropping, tailgaters, or visitors from stealing credentials."
  },
  {
    id: 91,
    question: "What is a SIM swap attack?",
    options: [
      "Tricking a mobile carrier into transferring a victim's phone number to an attacker's SIM card",
      "Physically stealing a SIM card from a victim's desk",
      "Buying fake SIM cards online to get free data access",
      "Upgrading cellular routers to newer models"
    ],
    answer: 0,
    explanation: "SIM swaps allow attackers to intercept SMS-based authentication codes and take over user accounts."
  },
  {
    id: 92,
    question: "What is spoofing?",
    options: [
      "Falsifying data to masquerade as a trusted entity (e.g., IP, domain, or email spoofing)",
      "Sending junk marketing mails to mailing lists",
      "A software bug that causes data values to duplicate",
      "Using virtual machines to run multiple operating systems"
    ],
    answer: 0,
    explanation: "Spoofing tricks networks or users into trusting malicious data by presenting it with authentic-looking headers or values."
  },
  {
    id: 93,
    question: "What is the primary indicator of a vishing call from a fake support representative?",
    options: [
      "A request for your password or verification codes to 'solve a system issue'",
      "An agent speaking with a professional tone",
      "A caller ID showing the company name accurately",
      "The representative asking for your name to confirm identity"
    ],
    answer: 0,
    explanation: "Legitimate support teams never ask for passwords, pins, or verification codes over a phone call."
  },
  {
    id: 94,
    question: "What is whaling targeted at?",
    options: [
      "Senior executives who have access to highly confidential corporate information",
      "Small business owners who use simple retail bank accounts",
      "Public school system databases and employee emails",
      "Web hosting platforms that control many domains"
    ],
    answer: 0,
    explanation: "Whaling targets senior executives because compromising them yields high-value corporate returns."
  },
  {
    id: 95,
    question: "What is clone phishing?",
    options: [
      "Copying a legitimate, previously delivered email and replacing links/attachments with malicious ones",
      "Using two matching computers to run identical phishing setups",
      "Registering 10 similar domain names at the same time",
      "Duplicating a victim's profile photo on social media networks"
    ],
    answer: 0,
    explanation: "Clone phishing uses real emails that the victim has received, spoofing the sender and altering links to trick the recipient."
  },
  {
    id: 96,
    question: "What is a watering hole website?",
    options: [
      "A popular public site compromised by attackers to infect visitors from specific targets",
      "A web directory listing safe cybersecurity tools",
      "A corporate intranet portal used for staff messaging",
      "A backup database mirror location"
    ],
    answer: 0,
    explanation: "By infecting a site that specific targets trust, attackers bypass perimeter defenses to compromise target systems."
  },
  {
    id: 97,
    question: "What does DKIM check verify?",
    options: [
      "That the email signature matches the public key published in the sender's DNS",
      "That the sender's IP address matches the domain's SPF record",
      "That the email subject does not contain spam words",
      "That the email size is smaller than the server limit"
    ],
    answer: 0,
    explanation: "DKIM checks verify the message's cryptographic signature against the public key, proving the email came from the domain and was not altered."
  },
  {
    id: 98,
    question: "What is DMARC failure action?",
    options: [
      "The action defined by the domain owner to take when an email fails both SPF and DKIM checks",
      "The automatically triggered backup server transition",
      "A crash warning logged on the client email software",
      "A notification sent to the registrar to delete the domain"
    ],
    answer: 0,
    explanation: "DMARC allows the domain owner to specify failure actions: none, quarantine, or reject."
  },
  {
    id: 99,
    question: "Why should you check the sender's email address domain rather than just the sender's display name?",
    options: [
      "The display name can be easily forged, while the email domain shows the true sender address",
      "The display name is always hidden on mobile devices",
      "The email address domain contains security encryption tokens",
      "The display name has a length limit that blocks phishing strings"
    ],
    answer: 0,
    explanation: "Display names are custom text and can be forged easily. Checking the email domain reveals the actual mailbox origin."
  },
  {
    id: 100,
    question: "What is threat hunting?",
    options: [
      "Proactively searching networks to detect and isolate threats that bypass security solutions",
      "Searching web pages for listings of open job roles in cybersecurity",
      "Running brute force utilities against external corporate networks",
      "Investigating employees' personal social media accounts for leaks"
    ],
    answer: 0,
    explanation: "Threat hunting is a proactive cybersecurity approach that searches for hidden compromises and threat actors within networks."
  },
  {
    id: 101,
    question: "What does SPF stand for in domain security?",
    options: [
      "Sender Policy Framework",
      "Simple Port Forwarding",
      "System Protection Feature",
      "Secure Packet Filter"
    ],
    answer: 0,
    explanation: "SPF stands for Sender Policy Framework, which lists authorized sending servers in a DNS TXT record."
  },
  {
    id: 102,
    question: "Which of the following headers indicates DKIM signature in an email?",
    options: [
      "DKIM-Signature",
      "X-DKIM-Key",
      "DKIM-Auth",
      "Received-DKIM"
    ],
    answer: 0,
    explanation: "The 'DKIM-Signature' header contains the cryptographic signature and alignment tags of the email."
  }
];
window.quizQuestions = quizQuestions;
