# Is Starknet Quantum Resistant? What Is Safe, What Is Not

Partly today, fully targeted for 2027. Starknet's STARK proofs are post-quantum by design; accounts and the bridge still migrate. AI is moving the deadline up.

- Page: https://starknetthesis.io/quantum
- Last modified: 2026-12-24
- Author: Lyskey
- Disclosure: Website made for educational purposes only. This is not financial advice. Always DYOR. A personal project, not affiliated with or endorsed by StarkWare. All views expressed here are my own.
- Live numbers: Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.
- Section anchors are written {#id}: append #id to the page URL to cite a section.

The quantum reckoning, accelerated by AI

## Quantum will break most chains. Starknet has been waiting for it. {#quantum-will-break-most-chains-starknet}

Governments, Big Tech and researchers are converging on the same timeline for when quantum breaks today’s cryptography. Since late 2026, AI is pulling it closer: models now find new attacks and make known ones cheaper. When it arrives, nearly every onchain wallet is exposed. For most of crypto, this is a threat. For Starknet, it highlights the strength of its architecture.

[See the fault line](https://starknetthesis.io/quantum#q-day-and-the-fault-line) [How Starknet is ready](https://starknetthesis.io/quantum#head-start-01) [Why AI moved the clock](https://starknetthesis.io/quantum#then-ai-moved-the-clock)

1. SEP 2026: [AI agents cut one step of Shor’s algorithm by 86%. By December: 92%.](https://starknetthesis.io/quantum#ai-makes-the-attack-cheaper)
2. NOV 30: [An AI model finds a theoretical quantum attack on lattices.](https://starknetthesis.io/quantum#ai-finds-a-lattice-attack)
3. DEC 02: [NSA, CISA and the White House cyber office: upgrade now. Nine tech giants: as soon as possible.](https://starknetthesis.io/quantum#washington-answers)
4. DEC 03: [Cloudflare moves its deadline from 2029 to 2027.](https://starknetthesis.io/quantum#cloudflare-moves-to-2027)
5. DEC 05: [Anthropic and OpenAI: unreleased models found weaknesses in internet cryptography.](https://starknetthesis.io/quantum#two-ai-labs-find-weaknesses)
6. DEC 08: [Ethereum Foundation enters war mode.](https://starknetthesis.io/quantum#ethereum-enters-war-mode)

The industry’s converging deadline 2029

[AI signal · the deadline is moving up](https://starknetthesis.io/quantum#then-ai-moved-the-clock)

Starknet will be ready before Q-day

## Is Starknet quantum resistant? {#is-starknet-quantum-resistant}

Partly today, fully targeted for 2027. Its STARK proofs are hash-based, post-quantum by design. Accounts still sign with ECDSA by default, but an account can switch to a post-quantum signature in one transaction, and post-quantum accounts have been [live in Bramble Wallet](https://x.com/Starknet/status/2133540325910266114) since December 17, 2026. State hashing, address derivation, the Ethereum bridge and data availability still migrate: [what is ready, what is not](https://starknetthesis.io/quantum#what-remains-is-mapped-owned-and).

## 01 · Money and mandates converged on quantum. {#nation-states-became-quantum-investors}

The catalyst

**Tab: 01 SOVEREIGN MOVES**

### States started taking equity. {#states-started-taking-equity}

For decades, government support for quantum computing meant research grants and patient science. In the span of a few weeks in spring 2026, that posture changed in nature: equity stakes, national programs, and the first hard regulatory deadlines.

#### UK ProQure {#uk-proqure}

March 17, 2026

GBP 2B

The UK’s national quantum program, part of a broader wave of sovereign quantum funding.

Link: https://www.gov.uk/government/news/uks-quantum-leap-tohelp-beat-diseasedeliver-high-paid-jobs-and-strengthen-national-security-as-first-country-in-the-world-to-roll-out-quantum

#### US takes equity {#us-takes-equity}

May 21, 2026

$2B

Letters of intent across 9 quantum firms, in exchange for minority equity. The federal government became, structurally, a venture investor in quantum.

Link: https://www.nist.gov/news-events/news/2026/05/department-commerce-announces-letters-intent-9-companies-2-billion

#### France responds {#france-responds}

May 22, 2026

EUR 1B

An immediate top-up of the national quantum strategy, announced by Macron at the CEA, in a speech naming the US and China as the only other countries with comparable technological breadth.

Link: https://www.elysee.fr/emmanuel-macron/2026/05/22/forum-europeen-sur-la-puissance-de-calcul-les-sciences-et-technologies-quantiques-et-les-semi-conducteurs

#### France targets a qualification deadline {#france-stops-certifying-classical-crypto}

June 16, 2026

2027

ANSSI, France’s cybersecurity agency, says it aims to require post-quantum cryptography for security products entering its qualification scheme from 2027, and that buying products without it "will not be reasonable" after 2030. Its approvals are a de facto requirement for French government agencies and critical infrastructure operators.

Link: https://cyber.gouv.fr/enjeux-technologiques/cryptographie-post-quantique/faq-pqc/

#### Switzerland’s regulator sets a date {#finma-expects-a-pqc-roadmap}

July 9, 2026

8%

FINMA Guidance 05/2026 expects supervised institutions to have a post-quantum cryptography roadmap in place by mid-2027 at the latest. Its survey of 60 Swiss financial institutions found that only 8 percent have one today.

Link: https://www.finma.ch/en/news/2026/07/20260709-mm-am-05-26/

#### Israel opens a national quantum call {#israel-opens-a-national-quantum-call}

July 20, 2026

NIS 100M

The Israel Innovation Authority opens a call for proposals, worth 100 million shekels (roughly $33 million), to establish a national quantum computing R&D infrastructure integrating at least three different quantum processing technologies. Applications close October 8, 2026.

Link: https://www.timesofisrael.com/israel-earmarks-nis-100-million-for-national-quantum-computing-rd-infrastructure/

**Tab: 02 EXECUTIVE ORDERS**

### Then the state armed itself. {#then-the-state-armed-itself}

On June 22, 2026, the White House signed two quantum executive orders the same day. One launches a national effort to build a government-scale machine. The other orders an accelerated, government-wide migration to post-quantum cryptography.

#### Ushering in the Next Frontier of Quantum Innovation {#ushering-in-the-next-frontier-of}

Executive Order 14413 · June 22, 2026

> “This national effort shall pursue development of a quantum computer at a scale intended to initiate the era of quantum-enabled scientific discovery, with the intent to deliver at least one such computer to a Department of Energy facility and, to the extent possible, make it available to the scientific community.”

[The full order in the Federal Register, 91 FR 38487](https://www.federalregister.gov/documents/2026/06/25/2026-12910/ushering-in-the-next-frontier-of-quantum-innovation) Sec. 4(a), the QC-ADDS Effort · 91 FR 38487

#### Securing the Nation Against Advanced Cryptographic Attacks {#securing-the-nation-against-advanced-cryptographic}

Executive Order 14412 · June 22, 2026

> “It is the policy of the United States to safeguard national security and maintain technological leadership by responsibly and effectively executing the transition of Federal information systems to National Institute of Standards and Technology (NIST)-approved Federal Information Processing Standards (FIPS) for Post-Quantum Cryptography (PQC), and to assist critical infrastructure owners and operators with their transitions.”

[The full order in the Federal Register, 91 FR 38483](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) Sec. 1, Policy · 91 FR 38483

**Tab: 03 PRIVATE CAPITAL**

### Private money made the same bet. {#private-money-made-the-same-bet}

The state was not alone. Starting in September 2025, the industry’s biggest names and funds committed capital at a scale quantum had never seen: record rounds, a vertical-integration acquisition, and the first real exit wave.

#### PsiQuantum raises a billion {#psiquantum-raises-a-billion}

September 10, 2025

$1B

PsiQuantum closes a $1 billion Series E co-led by BlackRock, Temasek, and Baillie Gifford at a $7 billion valuation, funding its path to million-qubit, fault-tolerant machines.

Link: https://www.psiquantum.com/news-import/psiquantum-1b-fundraise

#### IonQ buys its supply chain {#ionq-buys-its-supply-chain}

January 26, 2026

$1.8B

IonQ moves to acquire US chip foundry SkyWater, a pure-play quantum company vertically integrating its own hardware supply chain.

Link: https://investors.ionq.com/news/news-details/2026/IonQ-to-Acquire-SkyWater-Technology-Creating-the-Only-Vertically-Integrated-Full-Stack-Quantum-Platform-Company/default.aspx

#### The exit market opens {#the-exit-market-opens}

Q1 2026

$5.55B

Four exits in one quarter: Quantum Circuits is acquired for $550 million; Infleqtion ($1.675 billion), Horizon Quantum ($503 million), and Xanadu ($2.825 billion) go public. PitchBook had described exit activity as muted through 2025.

Link: https://pitchbook.brightspotcdn.com/a7/a8/a48432f54a4ca6d053fd3e4c08df/q2-2026-bit-by-qubit-global-quantum-computing-funding-hits-new-records-and-is-accelerating.pdf

#### Photonic’s record round {#photonics-record-round}

May 2026

$200M

Vancouver’s Photonic, a photonic quantum-computing company, closes over $200 million at a $2 billion post-money valuation, taking its total raised past $350 million.

Link: https://photonic.com/news/photonic-inc-closes-investment-round-with-over-200m-usd-275m-cad/

#### IBM commits {#ibm-commits}

June 2, 2026

$10B+

Over 5 years, targeting its first large-scale fault-tolerant quantum computer by 2029.

Link: https://newsroom.ibm.com/2026-06-02-ibm-commits-more-than-10-billion-to-quantum-computing,-funding-its-roadmap-from-todays-leading-systems-to-the-worlds-first-fault-tolerant-quantum-computers

#### Nvidia becomes a top deployer {#nvidia-becomes-a-top-deployer}

June 29, 2026

$1.6B

PitchBook data reported by Fortune puts Nvidia’s capital deployed into quantum at $1.6 billion, second only to BlackRock’s $1.7 billion. The sector’s top investors are no longer specialist VCs.

Link: https://fortune.com/2026/06/29/blackrock-nvidia-temasek-betting-billions-quantum-computing/

**Tab: 04 THE YEAR 2029**

### Finally, three of the biggest names in quantum converged on a single year. {#finally-three-of-the-biggest-names}

The three companies actually building the machines have independently pointed to the same date.

Microsoft 2029 · After its Majorana 2 chip, Microsoft says it now expects a scalable quantum computer by 2029, "cutting its original timeline in half". (link: https://news.microsoft.com/source/features/innovation/majorana-2-microsoft-discovery-agentic-ai/)

Google 2029 · Google set an internal deadline of 2029 to migrate its own infrastructure to post-quantum cryptography. (link: https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/)

IBM 2029 · IBM committed more than $10 billion over five years, targeting its first large-scale fault-tolerant quantum computer by 2029. (link: https://newsroom.ibm.com/2026-06-02-ibm-commits-more-than-10-billion-to-quantum-computing,-funding-its-roadmap-from-todays-leading-systems-to-the-worlds-first-fault-tolerant-quantum-computers)

#### Google Cloud publishes the plan {#google-cloud-publishes-the-plan}

August 12, 2026

2029

Google Cloud’s published migration roadmap targets full post-quantum readiness by 2029: store-now-decrypt-later mitigation by the end of 2027, signature and integrity work by the end of 2028. Hybrid ML-KEM with X25519 is already live on Cloud API endpoints and load balancers. 2029 is no longer just a threat estimate; it is a vendor commitment date.

Link: https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap

**Tab: 05 THE AI SIGNAL**

### Then AI moved the clock. {#then-ai-moved-the-clock}

In nine days, from November 30 to December 8, 2026, the pressure stopped coming only from quantum hardware. An AI model produced new results on the math behind the newest encryption standards, Washington answered within 48 hours, the largest technology companies asked everyone to migrate as soon as possible, Cloudflare, Anthropic and OpenAI pulled their own migrations into 2027, and the Ethereum Foundation declared war mode.

#### An AI finds a new attack on lattices {#ai-finds-a-lattice-attack}

November 30, 2026

4 papers

Anthropic publishes four lattice-cryptography papers whose results "were discovered by an internal research Claude model". One is a theoretical quantum attack on the structured lattices behind ML-KEM and ML-DSA, the main post-quantum standards. The independent Cryptography Incident Review Group finds it "falls far short of compromising the current NIST standards" and recommends continuing the transition.

Link: https://cirg.org/statements/1/

#### Washington answers in 48 hours {#washington-answers}

December 2, 2026

3 agencies

The Office of the National Cyber Director, the NSA and CISA issue a joint statement: American AI companies "have disclosed discoveries that impact the security of some cryptography currently in use". Their assessment is that these advances "do not present an immediate and widespread threat to that cryptography", and that industry and government must "expeditiously upgrade our digital infrastructure".

Link: https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities

#### Nine tech giants: as soon as possible {#nine-tech-giants}

December 2, 2026

9

Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle sign a joint statement saying they "strongly support the guidance issued by the U.S. government", and urging organizations "to accelerate the migration as soon as possible".

Link: https://www.anthropic.com/news/joint-statement-post-quantum-cryptography

#### Cloudflare pulls its deadline forward {#cloudflare-moves-to-2027}

December 3, 2026

2027

Cloudflare had planned to be fully post-quantum by 2029. It now says: "We are accelerating that plan to complete the work next year, 2027", with post-quantum certificates ready in Q1 2027 and tokens, TLS and SSH in Q2 2027.

Link: https://blog.cloudflare.com/project-quantum-leap/

#### Two AI labs find weaknesses in today’s cryptography {#two-ai-labs-find-weaknesses}

December 5, 2026

H1 2027

Anthropic and OpenAI say that, while testing unreleased models, their researchers separately found weaknesses in some of the cryptography that protects the internet, in its underlying mathematics. "These findings do not affect NIST’s post-quantum standards and they aren’t an immediate threat to the public", and they are unrelated to Anthropic’s lattice papers. Both are "bringing forward the migration of our own systems from several years out to the first half of 2027".

Link: https://www.anthropic.com/news/joint-statement-cryptography

#### The Ethereum Foundation enters war mode {#ethereum-enters-war-mode}

December 8, 2026

Q1 2027

The Ethereum Foundation says post-quantum and post-AI security "is now the top priority of everyone at the EF". "Until Ethereum is post-quantum on Mainnet, the EF is in war mode", it writes, and it favors targeting the Hegotá release on Mainnet in Q1 2027.

Link: https://blog.ethereum.org/2026/12/08/pqai-2

When states set compliance dates for quantum-resistant cryptography, presidents order the machine built and the defenses raised, private capital commits billions in the same months, and an AI model turns up a new theoretical attack on the very standards meant to replace today’s cryptography, the risk profile has changed. The biggest names in quantum have independently converged on the same year: 2029. That year is now a deadline. And since December 2026, the instruction from Washington and from nine of the largest tech companies is the same: migrate as soon as possible. By December 8, Cloudflare, Anthropic and OpenAI had pulled their own migrations into 2027, and the Ethereum Foundation had declared war mode.

## 02 · Q-day, and the fault line it draws. {#q-day-and-the-fault-line}

The threat

**Tab: 01 How quantum breaks your keys**

### One key. Two machines. {#one-key-two-machines}

Nearly every account in mainstream crypto is protected by the same lock: elliptic-curve signatures, the math that links your private key to your public address. Bitcoin and Ethereum both sign this way. Breaking that math with today’s computers would take longer than any human timescale, and a quantum computer collapses it to hours.

So what happens the day a quantum computer finally reaches the exit? It holds your private key, and your funds are already gone. That is the exact risk sitting under most blockchains today.

#### Classical {#classical}

Walks the corridors one by one, and keeps walking.

#### Quantum {#quantum}

Does not walk. It reads the maze and computes the exit.

- Elliptic-curve cryptography
- Shor’s algorithm
- Your private key
- Two machines

**Tab: 02 Secure until quantum computers arrive**

### Safe every day, until one day in 2029. {#safe-every-single-day-right-up}

A turkey grows more confident every day, fed and cared for, right up to Thanksgiving, the day it gets eaten. Every safe day made the turkey more certain the next one would be safe too. Most blockchains sit on the same curve: a lengthening track record of safety that proves nothing about the day the machine arrives.

Unlike the turkey, we can see the knife. And it is moving faster every year: the cost and the hardware needed to break these keys have been collapsing for over a decade, and every new paper brings the drop closer.

- The turkey
- Track record of safety
- One day in 2029
- We can see the knife

**Tab: 03 The attack gets cheaper every year**

### The cost of the attack is collapsing. {#the-cost-of-the-attack-is}

<500k

Fewer than half a million physical qubits: the March 2026 estimate for breaking secp256k1’s elliptic curve, the one behind most crypto wallets.

[Babbush et al., 30 Mar 2026](https://arxiv.org/abs/2603.28846)

Four estimates, four papers

physical qubits, as estimated at the time · log scale · not one series

~1,000,000,000 · 2012 · Factoring a 2000-bit number (Fowler et al.), ~1 day (link: https://arxiv.org/abs/1208.0928)

<1,000,000 · May 2025 · Factoring RSA-2048 (Gidney), <1 week (link: https://arxiv.org/abs/2505.15917)

<500,000 · Mar 2026 · ECDLP-256, secp256k1 (Google x EF), minutes (link: https://arxiv.org/abs/2603.28846)

~19,400 · Sep 2026 · ECDLP-256, secp256k1 (IonQ, trapped ions), ~26 days (link: https://eprint.iacr.org/2026/1916)

#### AI makes the attack cheaper, without a quantum computer {#ai-makes-the-attack-cheaper}

The pressure is not only from labs. September 2026: an [open leaderboard](https://ecdsa.fail) where humans and AI agents compete to make one step of Shor’s algorithm cheaper cut its score by 86% in months. By early December the same board read 92%. Note that this is one step in the stack a quantum attack needs, the full stack is still far from cheap.

[ECDSA.Fail, arXiv:2609.09582](https://arxiv.org/abs/2609.09582), 9 Sep 2026 · [project site](https://ecdsa.fail) · [code](https://github.com/Layr-Labs/ecdsafail-challenge) · read 2026-09-12 · board re-read 2026-12-04

Seven of the 36 authors work at StarkWare and the Starknet Foundation. (source: the author, checked 2026-12-04)

The second strand does not wait for quantum hardware at all. In late 2026, AI models found weaknesses in the mathematics of cryptography in use today: [a new theoretical attack on lattices](https://starknetthesis.io/quantum#ai-finds-a-lattice-attack), then [weaknesses Anthropic and OpenAI found in some of the cryptography that protects the internet](https://starknetthesis.io/quantum#two-ai-labs-find-weaknesses). Neither breaks the post-quantum standards, but nobody can say which assumption gives way next. That is why the ability to swap schemes quickly matters.

- Conditional estimates
- Physical qubits
- RSA-2048
- ECDLP-256

**Tab: 04 What is quantum-resistant, what is not**

### What breaks. What holds. {#what-breaks-what-holds}

[The Google and Ethereum Foundation paper (March 30, 2026)](https://arxiv.org/abs/2603.28846) maps exactly what breaks: a whole ECDLP-256 circuit of ~1,200 logical qubits and 90M Toffoli gates, executable on fewer than 500,000 physical qubits.

The exposure is concrete. On Bitcoin, 6.9M BTC is vulnerable. On Ethereum, 20.5M ETH sits in exposed top accounts, with $200B in stablecoins behind admin keys.

The paper draws a sharp line between what a quantum computer breaks and what it cannot touch:

#### Quantum-vulnerable {#quantum-vulnerable}

- ECDSA signatures (Bitcoin, Ethereum)
- BLS consensus signatures
- KZG commitments
- Pairing-based SNARKs (Groth16, Plonk)
- Optimistic rollups, sidechains

#### Quantum-safe {#quantum-safe}

- zk-STARK proofs
- Hash-based commitments (BLAKE2)
- Post-quantum signatures (Falcon, ML-DSA)[*](https://starknetthesis.io/quantum#falcon-ml-dsa-note)

In [the paper’s March 2026 risk chart](https://arxiv.org/abs/2603.28846), zk-STARK is the only proving category not flagged as quantum-vulnerable by Google, and Starknet’s proving system is named explicitly as resistant. The authors call the chart a point-in-time assessment.

December 2026 added a nuance to that right-hand column. Falcon and ML-DSA are lattice-based, and on November 30 an AI model at Anthropic produced a theoretical quantum attack on the structured lattices behind ML-KEM and ML-DSA. [The cryptographers who reviewed it](https://cirg.org/statements/1/) say it "falls far short of compromising the current NIST standards", and the papers do not discuss Falcon. They also say "it is reasonable to expect that the attack will be improved in the near future", and recommend "designing agile systems so that individual schemes can be replaced quickly if the need arises". zk-STARK proofs are hash-based, a different mathematical foundation that these papers do not address.

The Bitcoin case

### Bitcoin can be saved, at a price. {#bitcoin-can-be-saved-at-a-price}

Bitcoin’s signatures are ECDSA and Schnorr, and neither survives Shor. One published scheme gets around that without a soft fork: [QSB](https://github.com/avihu28/Quantum-Safe-Bitcoin-Transactions/), by StarkWare’s Avihu Levy, replaces the quantum-vulnerable step of earlier designs with a hash-to-sig puzzle whose security rests only on the pre-image resistance of RIPEMD-160, roughly 118 bits even against Shor, inside Bitcoin’s legacy limits of 201 non-push opcodes and 10,000 bytes. The first quantum-safe Bitcoin transaction [ran on Bitcoin mainnet on 26 August 2026](https://starkware.co/blog/the-first-quantum-safe-bitcoin-transaction-has-been-mined/).

**What it costs**

StarkWare is explicit about what this is not: QSB does not make Bitcoin itself quantum-safe, and it would not help an address whose public key was already published. The paper estimates $75 to $150 of cloud GPU compute for the off-chain search behind a single transaction. StarkWare has since reported lower costs for preparing one: [from $320 to $59](https://x.com/StarkWareLtd/status/2109651021622354225) on October 12, 2026, then [from $60 to $3](https://x.com/StarkWareLtd/status/2127824803210076403) on December 1. The transactions it produces are non-standard, so they never travel the ordinary mempool and need a direct path to a miner. It works, and it shows what quantum safety costs on a chain that was not built for it.

- 1,200 logical qubits, whole ECDLP-256 circuit
- 6.9M BTC
- 20.5M ETH
- $200B in stablecoins
- zk-STARK proofs

## 03 · Starknet will be ready before Q-day. {#starknet-will-be-ready-before-q}

The head start

Chains are not starting this from the same place, and several are not starting from nothing: [Ethereum publishes a post-quantum roadmap](https://ethereum.org/roadmap/security/quantum-resistance/) covering accounts, consensus signatures and its KZG commitments. The difference is what each has to replace. A chain whose proof system rests on elliptic curves has to change that proof system; Starknet’s rests on hash functions, so its proving layer needs no migration, and Ethereum’s own roadmap says as much about STARKs. What Starknet still owes is everything above that layer, which the rest of this section sets out.

**Tab: 01 By design**

### The proofs were born post-quantum. {#the-proofs-were-born-post-quantum}

STARKs

STARKs rely on hash functions, not elliptic curves, which is why Shor’s algorithm has nothing to attack. It comes from the [original STARK paper](https://eprint.iacr.org/2018/046) co-authored by StarkWare’s founders in 2018. Starknet’s entire proving layer, the foundation every other layer on the network rests on and the most expensive part to change, never needs to migrate.

> “The computational assumptions on which the security of these constructions is founded—the existence of collision-resistant hash functions [74] for interactive solutions, and common access to a random function (“the random oracle model” [50]) for non-interactive ones [85]—are not known to be susceptible to attacks by large-scale quantum computers; we call such solutions post-quantum secure.”Eli Ben-Sasson, Iddo Bentov, Yinon Horesh, Michael Riabzev · IACR ePrint 2018/046 · Sec. 1

**Tab: 02 Account abstraction**

### One transaction, not a hard fork. {#migration-is-one-transaction-not-a}

Native account abstraction

On Starknet, signature logic lives in the account contract, not in the protocol. Upgrading a wallet to post-quantum signatures is a single transaction by the user: no protocol change, no new address format, no network-wide coordination.

December 2026 made this more than a convenience. The schemes demonstrated so far, Falcon and ML-DSA, are lattice-based, and lattices are now under closer scrutiny. On Starknet a signature scheme is not a protocol commitment: an account that adopts one can replace it later the same way, with one transaction, while the proofs underneath stay hash-based. [StarkWare calls this cryptographic agility](https://starkware.co/blog/is-starknet-post-quantum-secure/), "a network’s ability to replace its cryptography without disrupting its operation".

Nobody knows which assumption AI weakens next. Starknet’s proofs rest on hash functions alone, and an account can change its signature scheme in one transaction, keeping its address and funds.

Most chains

- Protocol-level hard fork
- New address formats
- Forced user migration

Starknet

- Deploy a new account contract
- Same network, same wallet interface, self-custody intact
- One-transaction migration per user

WALLET / ACCOUNT CONTRACT

1 transaction migration quantum-vulnerable

**Tab: 03 On mainnet**

### Post-quantum accounts are deployable on Mainnet today. {#post-quantum-wallets-already-running-on}

- April 2026: [StarkWare announced S2morrow live on Starknet Mainnet, using Falcon-512](https://www.linkedin.com/posts/starkware_post-quantum-wallets-are-now-live-on-starknet-activity-7445099734052225024-MUUi). (sources: https://www.linkedin.com/posts/starkware_post-quantum-wallets-are-now-live-on-starknet-activity-7445099734052225024-MUUi, https://starkware.co/blog/the-architecture-advantage-starknets-quantum-readiness-roadmap/, checked 2026-12-03)
- 22 July 2026: [an OpenZeppelin Falcon-512 account executed a real transfer on Starknet mainnet](https://x.com/StarkWareLtd/status/2079955780019864015), for a fee of 1.93 STRK, a few cents. (sources: https://x.com/StarkWareLtd/status/2079955780019864015, https://starkware.co/blog/is-starknet-post-quantum-secure/, checked 2026-12-03)
- Two teams wrote Falcon-512 accounts in Cairo independently, and neither needed the protocol to change: signature logic lives in the account, so shipping a post-quantum one takes nobody’s permission.
- October 2026: StarkWare sent a testnet transaction signed with an ML-DSA key that a phone generated and held inside its secure hardware, verified onchain without a hard fork. (source: https://starkware.co/blog/is-starknet-post-quantum-secure/, checked 2026-12-03)
- October 2026: independent developer Juno, who is not affiliated with StarkWare, showed on testnet that an existing account can switch to hybrid ECDSA and Falcon-512 signatures in a single transaction, keeping its address and funds, across the eleven wallet account classes he found in active mainnet use. (source: https://starkware.co/blog/is-starknet-post-quantum-secure/, checked 2026-12-03)
- 17 December 2026: [post-quantum accounts went live in Bramble Wallet](https://x.com/Starknet/status/2133540325910266114), for users who opt in.

Simply put, quantum-safe accounts can be deployed on Starknet Mainnet today, and adopting one is a single transaction for the user rather than a migration for the network.

### What remains is mapped, owned, and targeted for 2027. {#what-remains-is-mapped-owned-and}

The head start does not cover everything. Here is every remaining cryptographic surface on Starknet: what it runs on today, what it moves to, who owns the change, and whether it is live, demonstrated, planned, research or somebody else’s to migrate. Filter by status, and click any row for the details and its source.

Rows by status: All 9 · Live 2 · Planned 2 · Demonstrated 1 · Research 1 · External dependency 2 · L1 in development 1

The path to end-to-end

**Table: Foundation**

| Surface | Current | Desired | Roadmap status | Owner |
| --- | --- | --- | --- | --- |
| STARK prover | Hash-based (no ECC) | n/a | Live | Starknet |

**STARK prover** {#stark-prover}: The core proof system relies on collision-resistant hash functions, not elliptic curves, so it carries no quantum exposure. This is the layer that is normally the most expensive to change, and on Starknet it was never the problem. Security still depends on the chosen hashes, parameters and implementation.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

Foundation

Architecture advantage

No migration needed

**Table: Phase 1**

| Surface | Current | Desired | Roadmap status | Owner |
| --- | --- | --- | --- | --- |
| State trie hashing | Pedersen | BLAKE2 | Planned | Starknet |
| Address derivation | Pedersen | BLAKE2 | Planned | Starknet |
| OS program & config hash | BLAKE2s-256 | BLAKE2s-256 | Live in v0.14.3 | Starknet |

**State trie hashing** {#state-trie-hashing}: The contracts and storage tries commit state with Pedersen today. The published direction is BLAKE2, which would remove the ability to forge balance proofs and is also cheaper to prove than Pedersen.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

**Address derivation** {#address-derivation}: Account and contract addresses are derived with Pedersen. Moving derivation to BLAKE2 would close a narrow window where an attacker could find a collision and slip a malicious contract into an address before it is funded.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

**OS program & config hash** {#os-config-hash}: The OS program hash and the chain’s environment anchor (chain ID, version, fee token) were hashed with Pedersen. Both moved to a BLAKE2s-256 construction in Starknet v0.14.3 and have been live on Mainnet since July 8, 2026.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

Phase 1

Secure the future

Targeting 2027

The aim is that every new deployment, transaction and state update becomes quantum-safe by default: Pedersen would move to BLAKE2 across state commitment and address derivation. The chain environment has already moved (v0.14.3, July 2026). State commitment and address derivation are published direction, targeting 2027. Consensus signatures are not a line in the November register; the June 30 roadmap says new features, including onchain consensus signatures, will be built on post-quantum schemes.

State trie hashing Address derivation OS program & config hash

**Table: Accounts**

| Surface | Current | Desired | Roadmap status | Owner |
| --- | --- | --- | --- | --- |
| Accounts | ECDSA (Stark curve) | Post-quantum account | Demonstrated | Account owners |

**Accounts** {#accounts}: Standard Starknet accounts still sign with ECDSA on the Stark curve, which a large quantum computer running Shor’s algorithm could forge. Protocol upgrades leave existing accounts as they are: an account becomes post-quantum only when its owner moves it. Demonstrated so far: an OpenZeppelin Falcon-512 account on mainnet (July 2026), an ML-DSA account signed from phone secure hardware on testnet (October 2026), and an independent in-place migration prototype on Sepolia (October 2026). Since December 17, 2026, post-quantum accounts have been [live in Bramble Wallet](https://x.com/Starknet/status/2133540325910266114) for users who opt in; default accounts in other wallets still sign with ECDSA. What remains: wider wallet support, key management, audits and adoption.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

Accounts

The owner’s move

Opt-in, wallet by wallet

Account owners choose when to adopt a post-quantum account. Bramble Wallet has offered one since December 17, 2026; default accounts in other wallets still sign with ECDSA. No network upgrade is involved.

Accounts

**Table: Phase 2**

| Surface | Current | Desired | Roadmap status | Owner |
| --- | --- | --- | --- | --- |
| Legacy storage | Pedersen (slot keys) | BLAKE2 | Research | Starknet |

**Legacy storage** {#legacy-storage}: Contracts already deployed under Pedersen-derived storage keys keep working, but their internal key derivation would no longer align once the trie moves. Bringing them forward is research: StarkWare has described wanting a migration path for legacy deployments, and there is no public specification, no implementation, no released toolkit and no developer workflow.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

Phase 2

Migrate what exists

≈ 1 month after Phase 1

Existing contracts keep working, and bringing their storage key derivation into alignment is still research: no public specification, no implementation, no released toolkit.

Legacy storage

**Table: Phase 3**

| Surface | Current | Desired | Roadmap status | Owner |
| --- | --- | --- | --- | --- |
| secp syscalls | secp256k1/r1 (ECDSA) | TBD | External | Ethereum |
| Blob data availability | KZG commitment | TBD | External | Ethereum |
| Base layer | Ethereum L2 (inherits the two surfaces above) | Starknet L1 (hash-based) | L1 in development | Starknet |

**secp syscalls** {#secp-syscalls}: The Cairo VM’s secp256k1/r1 syscalls support L1 to L2 messaging and the Ethereum bridge. They are quantum-vulnerable, and removing them depends on Ethereum migrating first, otherwise the bridge breaks.

Source [StarkWare Quantum Hub, roadmap and migration register (updated 24 November 2026)](https://quantum.starkware.co/roadmap), read 2026-12-03

**Blob data availability** {#blob-data-availability}: State-diff data posted to Ethereum as blobs is anchored by a KZG commitment, which is quantum-vulnerable. A KZG compromise would affect data availability transparency, not state-transition soundness, which the STARK proof still protects.

Fallback Starknet’s sequencer can already post state diffs as calldata instead of blobs, a switch that exists today for blob-price spikes and does not depend on KZG. Source [Starknet docs, data availability](https://docs.starknet.io/architecture/data-availability/), read 2026-09-09

**Base layer** {#base-layer}: On October 8, 2026, StarkWare CEO [Eli Ben-Sasson](https://x.com/EliBenSasson/status/2108110129572741426) asked publicly whether Starknet should become an L1 for post-quantum agility, and [Starknet](https://x.com/Starknet/status/2108113391525204034) confirmed the same day that it was actively considering it. A non-binding [Snapshot poll](https://starkware.co/blog/whats-next-following-the-starknet-l1-vote/) of STRK stakers and delegators followed from October 15 to 22: 93.52% of voting power backed researching it, with 3,236 votes cast.

On December 3, 2026, Ben-Sasson set out the plan in a [vision paper](https://x.com/EliBenSasson/status/2128529650976473282), “Starknet L1: Post-Quantum Money”. It proposes a lean base chain that only holds and moves assets, whose first signature schemes are all hash-based. [STRK](https://starknetthesis.io/strk) would be its native asset, and today’s Starknet would keep running as a layer on top of it, settling to it through ZK-STARKs.

On December 9, 2026, the node code went public on [GitHub](https://github.com/starkware-libs/starknet-l1), where it is described as not audited and running only on development networks, and [Starknet said that day](https://x.com/Starknet/status/2130656639560950204) that the public testnet would follow in about 40 days. Its [December 22 post on consensus and finality](https://l1.starknet.io/L1/blog/starknet-l1-consensus-and-finality) proposes a base layer secured by proof of work through merged mining with [Bitcoin](https://starknetthesis.io/btcfi), with a finality rule that stops finalized blocks from being reorganized.

Roadmap

- Technical papers detailing the full design
- Community discussion & governance vote
- Public testnet targeted for mid-January 2027
- Mainnet targeted for Q1 2027

(source: https://x.com/EliBenSasson/status/2128529650976473282, checked 2026-12-04)

- Public status: Vision paper published, [code open-sourced](https://github.com/starkware-libs/starknet-l1) (9 Dec 2026)
- October poll (non-binding): 93.52% in favor
- Public testnet: Targeted for mid-January 2027
- Mainnet target: Q1 2027
- Ethereum roadmap: [December 2029](https://ethereum.org/roadmap/security/quantum-resistance/)

[How Starknet got here: the L1 story so far](https://starknet-l1-history.vercel.app)

Phase 3

A new base layer: Starknet L1

Starknet L1, mainnet target Q1 2027

Two surfaces sit outside Starknet’s direct control while it settles on Ethereum: the bridge’s secp syscalls and blob data availability. As an Ethereum L2 they would have followed Ethereum’s schedule, which targets December 2029. Starknet is building its own base layer instead: [Starknet L1](https://starknetthesis.io/l1), proposed on December 3, 2026, with its node code public since December 9. On it, both become Starknet’s to decide.

secp syscalls (bridge) Blob data availability (KZG)

Fallback: state diffs can be posted as calldata instead of blobs

Destination

Full post-quantum security

2027 target

Testnet: estimated 18 January 2027

estimate: about 45 days from the December 3 announcement

Mainnet: by 31 March 2027 (Q1 target)

Q1 2027 target; counts to the quarter’s last day

StarkWare’s goal for 2027 is post-quantum security across every component Starknet relies on. Four of the six remaining components do not depend on the base layer. The bridge and data availability reach it on Starknet’s own base layer, Starknet L1: testnet targeted within 45 days of the December 3, 2026 announcement, mainnet targeted for the first quarter of 2027. The design is subject to audits and governance votes, and no timeline is guaranteed.

[Watch the road to Starknet L1 · 2 min 38](https://starknet-l1-history.vercel.app)

**Starknet L1, in Eli Ben-Sasson’s words**

**Tab: Eli Ben-Sasson 01**

#### Starknet could become an L1

Eli Ben-Sasson 01

**Tab: Eli Ben-Sasson 02**

#### Where Ethereum is heading, Starknet already is. Why wait?

Eli Ben-Sasson 02

**Tab: Eli Ben-Sasson 03**

#### We’ve known how to address the quantum threat since 2018.

Eli Ben-Sasson 03

**Tab: Eli Ben-Sasson 04**

#### AI is accelerating the quantum threat. We must prepare now.

Eli Ben-Sasson 04

In February 2026, Prof. Scott Aaronson joined [StarkWare’s Scientific Advisory Board](https://starkware.co/blog/quantum-computing-expert-scott-aaronson-joins-starkware/) with a clear mandate: pressure-test this roadmap. Every assumption about what quantum computers can and cannot do, every cryptographic choice on the path to end-to-end resistance, now gets challenged by one of the foremost authorities in the field.

Scott Aaronson · Schlumberger Chair of Computer Science, UT Austin · Founding Director, Quantum Information Center

On December 3, 2026, [Nikita Bier](https://x.com/nikitabier/status/2128539378649641145), former head of product at X, joined Starknet as an advisor, in his words “to prepare consumers for the transition to a post-quantum world”.

Nikita Bier · Advisor, Starknet · former head of product, X (sources: https://x.com/nikitabier/status/2128539378649641145, https://cointelegraph.com/news/strk-jumps-starknet-quantum-resistant-l1-nikita-bier, checked 2026-12-03)

The core of Starknet’s quantum case.

**Tab: THE THREAT**

#### Starknet's strength against the quantum threat, and what are the missing pieces

THE THREAT 01 · 1:13

**Tab: THE MIGRATION**

#### Starknet's seamless migration to post-quantum security

THE MIGRATION 02 · 0:55

**Tab: THE WHITE PAPER**

#### Post-quantum by design: the ZK-STARK white paper called it eight years ago

THE WHITE PAPER 03 · 0:58

**Tab: HOW LITTLE CHANGES**

#### How little Starknet needs to change to go post-quantum

HOW LITTLE CHANGES 04 · 1:12

Eli Ben-Sasson · StarkWare co-founder and CEO (source: https://starkware.co/team/, checked 2026-08-22)

Q-day

## On the day the line is drawn for everyone, most chains will discover which side they were born on. Starknet already knows. {#on-the-day-the-line-is}

**Latest Quantum × Starknet news**

- 22 December, 2026: [Second technical blog post explaining the choice of consensus mechanism for Starknet L1](https://x.com/Starknet/status/2135371788347650428?s=20)
- 17 December, 2026: [Post-quantum accounts are now live in Bramble Wallet](https://x.com/Starknet/status/2133540325910266114?s=20)
- 15 December, 2026: [First technical blog post explaining the four core principles behind Starknet L1](https://x.com/Starknet/status/2132875684133384560?s=20)
- 9 December, 2026: [Open-sourcing of the Starknet L1 code](https://x.com/Starknet/status/2130656639560950204?s=20)
- 4 December, 2026: [Starknet L1 roadmap](https://x.com/StarkWareLtd/status/2128792267918090518?s=20)
- 3 December, 2026: [Nikita Bier joins Starknet as an advisor, to prepare consumers for the transition to a post-quantum world](https://x.com/nikitabier/status/2128539378649641145)
- 3 December, 2026: [Release of the Starknet L1 vision paper](https://x.com/EliBenSasson/status/2128529650976473282)
- 1 December, 2026: [Reduction in the cost of preparing a quantum-safe Bitcoin tx from $60 to $3](https://x.com/StarkWareLtd/status/2127824803210076403?s=20)
- 3 November, 2026: [Anthropic announced that it is using STARKs for its verifiable AI research](https://x.com/StarkWareLtd/status/2117717695340724544?a=KMHWo1CBsmKhcTXYIKI&s=20)
- 26 October, 2026: [In less than a week, the Falcon Challenge has reduced Falcon-512 verification costs by 50.2%](https://x.com/StarkWareLtd/status/2114756478301315228?s=20)
- 22 October, 2026: [The community endorsed the idea of Starknet becoming an independent L1, giving StarkWare and the Starknet Foundation the green light to begin researching the possibility.](https://x.com/Starknet/status/2113220132512420110?s=20)
- 21 October, 2026: [The Starknet ecosystem launches an open challenge to make quantum-safe signatures cheaper on Starknet](https://x.com/Starknet/status/2112922637848703424?s=20)
- 15 October, 2026: [The Starknet ecosystem launches a non-binding vote on whether Starknet should become an independent L1](https://x.com/StarkWareLtd/status/2110635783862321354?s=20)
- 12 October, 2026: [Europol explicitly cites StarkWare in its report on quantum threats to crypto.](https://x.com/StarkWareLtd/status/2109509154314518979?s=20)
- 12 October, 2026: [A quantum-safe Bitcoin transaction now costs ~$59, an 82% reduction driven by developers and AI agents](https://x.com/StarkWareLtd/status/2109651021622354225)
- 9 October, 2026: [First post-quantum STARK proof generated on a phone and accepted by a live mainnet](https://x.com/omarespejel/status/2108573211416015104)
- 8 October, 2026: [Starknet is actively considering becoming an L1, to be the first fully quantum-resistant network in 2027](https://x.com/Starknet/status/2108113391525204034)
- 8 October, 2026: [StarkWare’s CEO raises the possibility of turning Starknet into an independent L1 to remove its dependence on Ethereum’s post-quantum security roadmap.](https://x.com/EliBenSasson/status/2108110129572741426)
- 5 October, 2026: [A phone can now sign a quantum-resistant Starknet transaction](https://x.com/StarkWareLtd/status/2107139847613972590?s=20)
- 23 September, 2026: [In a single week of the QSB Challenge, the cost of a quantum-safe Bitcoin transaction dropped by 79%](https://x.com/StarkWareLtd/status/2102791757104849320?s=20)
- Sep 16, 2026: [StarkWare launched the Quantum-Safe Bitcoin Autoresearch Challenge in partnership with Eigen Labs and Yukon Research](https://x.com/StarkWareLtd/status/2100239431764705353)
- September 10, 2026: [Seven people from StarkWare and the Starknet Foundation are among the co-authors of the ECDSA paper.](https://x.com/StarkWareLtd/status/2098041660655464869?s=20)
- August 26, 2026: [StarkWare executed the first quantum-safe Bitcoin transaction on mainnet.](https://x.com/avihu28/status/2092742315995480266)
- 30 July 2026: [StarkWare launches the Starknet Post-Quantum Hub](https://x.com/StarkWareLtd/status/2082815746632016364)
- July 2026: [A post-quantum Starknet account, built according to the full Falcon-512 specification, executed a real transaction on Mainnet.](https://x.com/StarkWareLtd/status/2079955780019864015)
- June 2026: [StarkWare unveils its roadmap to make Starknet fully post-quantum secure, end-to-end](https://x.com/StarkWareLtd/status/2071935303963861074)
- April 2026: [The first post-quantum-secure wallet is now live on Starknet Mainnet.](https://x.com/StarkWareLtd/status/2039336873982599426)
- April 2026: [Google recognizes Starknet's proving tech as post-quantum secure](https://x.com/Starknet/status/2044669627834261693)
- April 2026: [StarkWare CPO Avihu proposes a concrete way to make Bitcoin post-quantum secure today, without a soft fork: QSB.](https://x.com/avihu28/status/2042287457530478720)
- February 2026: [StarkWare hires Prof. Scott Aaronson, one of the world's leading minds in quantum computing](https://x.com/StarkWareLtd/status/2019411010377908602)
- December 2024: [Starknet's answer to Google's latest breakthrough accelerating the quantum threat](https://x.com/StarkWareLtd/status/1869392150062039076)
- 2018: [The STARK Whitepaper: a new post-quantum-secure technology bringing scalability and privacy to blockchains.](https://x.com/StarkWareLtd/status/2058381265884033264)
- 26 November: [Launch of a quantum autoresearch challenge](https://x.com/Starknet/status/2125975493203881995?s=20)

---

Source page: https://starknetthesis.io/quantum · Index for agents: https://starknetthesis.io/llms.txt · Site as JSON: https://starknetthesis.io/thesis.json
