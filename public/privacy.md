# What Is STRK20? Private Transfers on Starknet, Explained

STRK20 is Starknet's privacy pool for any token: shield in seconds for about $0.12, swap and lend privately, with a scoped lawful-disclosure path. How it works.

- Page: https://starknetthesis.io/privacy
- Last modified: 2026-12-24
- Author: Lyskey
- Disclosure: Website made for educational purposes only. This is not financial advice. Always DYOR. A personal project, not affiliated with or endorsed by StarkWare. All views expressed here are my own.
- Live numbers: Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.
- Section anchors are written {#id}: append #id to the page URL to cite a section.

The privacy flip

## Onchain, everything is public. {#your-savings-your-strategy-your-next}

Crypto built the most surveilled financial system in history, by accident. Starknet shipped the layer that ends it: private to the market, answerable to the law, and live today.

[See how it works](https://starknetthesis.io/privacy#why-starknet-structurally) [See what is live](https://starknetthesis.io/privacy#the-most-complete-privacy-ecosystem)

- 7/7 Completeness score
- ~$0.12 Lowest privacy fee in DeFi

Starknet made that optional

## What is STRK20? {#what-is-strk20}

STRK20 is Starknet’s privacy standard: one shared pool where any token, from STRK and USDC to ETH and [BTC](https://starknetthesis.io/btcfi), sits shielded in any amount. You shield in seconds from Ready or Xverse, then transfer, swap and lend privately, for about $0.12 per action, settled in [STRK](https://starknetthesis.io/strk). A viewing key is escrowed at entry: only a verified lawful request can use it, and only within its scope.

## 01 · The cost of being visible {#the-cost-of-being-visible}

The problem

Transparency is not free. The invoice arrives on three separate bills: extraction, strategy, and absence.

**Tab: 01 Extraction**

BILL Nº 01 · EXTRACTION 01 / 03

STATUS

### A STANDING TAX

CHARGED ON EVERY VISIBLE TRADE

#### FINE PRINT · EXTRACTION

Every pending transaction in the public mempool announces what you are about to do to the parties best equipped to charge you for it. Billions extracted on Ethereum since the Merge; $370 to $500 million taken by Solana’s sandwich bots in barely a year and a half; the same extraction runs on every transparent chain. A standing tax on anyone who interacts where everyone can watch.

- 01 MEV extracted on Ethereum since the Merge $B+
- 02 Sandwich bots on Solana in 16 months $370 to 500M

**Tab: 02 Strategy**

BILL Nº 02 · STRATEGY 02 / 03

STATUS

### BAIT, ACCEPTED

YOUR LIQUIDATION LEVELS, PUBLISHED TRANSPARENTLY TO THE ENTIRE WORLD

#### FINE PRINT · STRATEGY

May 2025: James Wynn runs the largest publicly visible leveraged position in crypto history, $1.25B at 40x leverage on Hyperliquid. His liquidation price was known to everyone, down to the penny. The position got liquidated, and the account ended the month at $23. "They are hunting me," he posted, reopening a $100M position, which got liquidated too. A year earlier, the market got Egorov’s levels the same way, in his borrowing strategy against his own CRV, and left $10M of bad debt across several lending markets. And this is no isolated event: it happens every day, across every DeFi vertical.

- 01 J. Wynn, $1.25B position, liq. price public LIQUIDATED
- 02 M. Egorov, $96M in loans against his own CRV LIQUIDATED
- 03 Bad debt left to the lending markets $10M

**Tab: 03 Absence**

BILL Nº 03 · ABSENCE 03 / 03

STATUS

### WAITING OUTSIDE

THE CAPITAL THAT NEVER ARRIVES

#### FINE PRINT · ABSENCE

Institutions do not publish supplier lists, treasuries do not broadcast rebalances, and sovereigns do not accumulate in daylight. The spot Bitcoin ETFs launched in January 2024 with every issuer declining to publish its addresses; it took Arkham twelve days to map BlackRock’s and Fidelity’s wallets anyway, over 58,000 BTC exposed before either firm had said a word. That is why the capital stays away: on transparent rails, showing up means being mapped. This is the bill nobody sees getting paid, and it is the biggest of the three.

- 01 BTC in use in DeFi vs total value $14B / $1.5T
- 02 Tokenized RWAs parked as registry entries, usage kept off $30B+
- 03 B2B stablecoins vs the market they can’t attract $226B / $89T

There is one way to cut every line on those bills: onchain privacy.

## 02 · Three walls, fifty years of precedent {#three-walls-fifty-years-of-precedent}

The precedent

Crypto has attempted privacy for a decade. Every attempt hit at least one of three walls: compliance, composability, and scale.

Tornado Cash was the category’s most used product until OFAC sanctioned it in 2022, and what put it on the list was not the hiding: it was the absence of any mechanism, for anyone, ever, to answer a court. Zcash, Monero and Aztec chose dedicated chains and paid for it in isolation, while Railgun stayed on the EVM and charges 0.25% each way. And a crowd you can count is not a crowd: Tornado split its users into fixed denominations and thinned every one of them.

01 · COMPLIANCE

### Compliance: a privacy system with no disclosure path is unbankable by design. {#wall-n-01compliance-a-privacy-system}

Sanctioned in 2022, and the people who wrote it went to prison. Not for the hiding, for having no way to answer a court.

CASE FILE · NL

ALEXEY PERTSEV

Arrested in the Netherlands days after the sanctions. Sentenced May 2024: five years and four months of jail, money laundering.

STATUS: APPEALING

CASE FILE · US

ROMAN STORM

Arrested near Seattle, 2023. Convicted August 2025: unlicensed money transmitting. Jury hung on counts carrying forty more years.

STATUS: POST-TRIAL MOTIONS

02 · COMPOSABILITY

### Composability: privacy kept being built as a destination, and destinations empty out. {#wall-n-02composability-privacy-kept-being}

A private chain of your own means no applications and no liquidity. Reaching either one means crossing back out in public.

PRIVACY ISLAND

ZCASH · MONERO · AZTEC REAL PRIVACY, NO ECONOMY

EVERY CROSSING IS PUBLIC

DEFI MAINLAND

LIQUIDITY · LENDING · MARKETS REAL ECONOMY, NO PRIVACY

03 · SCALE

### Scale: anonymity is headcount. You are only as hidden as the crowd is large. {#wall-n-03scale-anonymity-is-headcount}

Hiding needs a crowd, and a crowd needs users. Drag the slider: at eight, you are one of eight.

HOW HIDDEN ARE YOU? DRAG THE CROWD.

2022

The year OFAC sanctioned Tornado Cash, until then the category’s most used product.

$500,000

The Railgun cut on shielding then unshielding a $100M treasury, for privacy alone.

69.1%

How far simple heuristics could shrink Zcash’s effective anonymity set ([UCL, 2018](https://www.usenix.org/conference/usenixsecurity18/presentation/kappos)).

Starknet is the first design to clear all three at once.

## 03 · Why Starknet, structurally {#why-starknet-structurally}

The architecture

Strip away the branding and it comes down to architecture: Starknet is, structurally, the strongest privacy platform in production today. Not on one criterion. On all of them.

**Table: Privacy completeness by protocol. Seven criteria scored yes, partial (not counted) or no, with each protocol’s total out of seven.**

| Criterion | STRK20 7/7 | AZTEC 4/7 | ZAMA 4/7 | RAILGUN 3/7 | CANTON 3/7 | MONERO 2/7 | ZCASH 1/7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Multi-Asset Multi-asset, one pool, all tokens | yes | yes | yes | yes | no | no | no |
| No Secrets No user-managed secrets, nothing to back up | yes | Client-side note management is the user's problem. | Relies on threshold key infrastructure users must depend on. | Note secrets live client-side; losing them means losing access. | Participants operate nodes and manage their own state. | Users hold and manage their own keys and wallet state. | Wallets manage spending and viewing keys, and must scan the whole chain to find notes. |
| Compliance Compliance path, scoped disclosure | yes | partial, not counted | yes | partial, not counted | yes | partial, not counted | partial, not counted |
| Fast Fast shield and unshield, seconds both ways | yes | yes | no | no | no | yes | no |
| Programmable Programmable, private app logic | yes | yes | yes | no | no | no | no |
| Defi DeFi composability, existing protocols | yes | yes | no | yes | yes | no | no |
| Ecosystem Existing ecosystem, real users and liquidity | yes | no | yes | yes | yes | yes | yes |

Yes Partial, not counted No

### So how does one chain check every box at once? {#so-how-does-one-chain-check}

The answer starts sixteen years back, with Satoshi himself naming the tool.

[bitcointalk.org/index.php?topic=770](https://bitcointalk.org/index.php?topic=770.msg9074#msg9074) August 11, 2010

Satoshi Nakamoto, Bitcointalk thread 770, August 11, 2010

**Tab: 2010 Satoshi’s open question**

#### Satoshi’s open question {#satoshi-s-open-question}

Satoshi says a much better Bitcoin would be possible if privacy could be solved, and that he cannot see how to apply zero-knowledge proofs to it.

[Bitcointalk, thread 770](https://satoshi.nakamotoinstitute.org/posts/bitcointalk/threads/174/)

**Tab: 2013 The San Jose talk**

#### The San Jose talk {#the-san-jose-talk}

At Bitcoin 2013, Eli Ben-Sasson puts succinct zero-knowledge proofs in front of a Bitcoin audience: the tool Satoshi could not see how to use.

[Bitcoin 2013, San Jose](https://www.youtube.com/watch?v=kLueWNsYRno)

**Tab: 2014 The Zerocash paper**

#### The Zerocash paper {#the-zerocash-paper}

Fully private payments on a public ledger, from zero-knowledge proofs, with Eli Ben-Sasson among the authors.

[Zerocash, IEEE S&P 2014](https://eprint.iacr.org/2014/349)

**Tab: 2016 Zcash founding scientist**

#### Zcash founding scientist {#zcash-founding-scientist}

The Zerocash design ships as a live chain, with Eli Ben-Sasson as founding scientist. Private, but one asset on one purpose-built network.

[Zcash, founding scientist](https://en.wikipedia.org/wiki/Eli_Ben-Sasson)

**Tab: 2018 StarkWare founded**

#### StarkWare founded {#starkware-founded}

STARK proofs go to production: transparent, [hash-based](https://starknetthesis.io/quantum), built to scale. The proof system that would carry Starknet.

[StarkWare](https://starkware.co)

**Tab: 2026 STRK20 live**

#### STRK20 live {#strk20-live}

Private transfers, swaps and balances for any asset on Starknet, with wallet-level UX. The 2010 question has an answer on a general-purpose chain.

[Starknet, mainnet](https://x.com/Starknet/status/2064375302957289598)

Sixteen years later, the answer shipped.

Eli Ben-Sasson presented ZK as the fix for Bitcoin’s privacy and scaling at the San Jose conference in 2013. He co-authored the 2014 Zerocash paper, the note-and-nullifier model every modern shielded system descends from, and became a founding scientist of Zcash to fix privacy in crypto. Then he co-founded StarkWare to fix scaling with ZK-STARKs. In 2026, the circle closed: ZK-STARK on Starknet switched on its second property, privacy coupled with scaling.

And the mechanism was the point.

The main strength of ZK-STARKs is the verification model itself. Chains that verify by re-execution cannot retrofit privacy: strip out the inputs and there is nothing left for validators to check. Starknet, based on ZK-STARKs, verifies proofs instead, and checking a proof requires none of the underlying data. And this was the plan from the very beginning.

The core of Starknet’s architecture.

#### How Starknet’s ZK architecture works in practice {#how-starknets-zk-architecture-works-in}

ARCHITECTURE 01 · 2:42

#### ZK-STARK Under the Hood: Starknet’s Sequencer {#zk-stark-under-the-hood-starknets}

SEQUENCER 02 · 2:24

#### ZK-STARK Under the Hood: Starknet’s Prover {#zk-stark-under-the-hood-starknets-2}

PROVER 03 · 2:26

#### ZK-STARK Under the Hood: Proof Verification on Ethereum {#zk-stark-under-the-hood-proof}

VERIFICATION 04 · 3:28

[PREFER IT WRITTEN? THE FULL ARCHITECTURE BEHIND STARKNET AND STARK PROOFS](https://x.com/StarkWareLtd/status/2055266920136425728)

Based on that, Starknet built everything around proving, from scratch, optimizing every layer of the stack:

**Tab: PROPERTY 01 Speed ELIMINATES: DEDICATED PRIVACY L1s**

#### Speed {#speed}

PROPERTY 01

A privacy system is a consumer product before it is a cryptographic one, and private UX dies at high latency. Starknet has capacity for around 1,000 TPS (a ceiling, not today’s average use), with 10,000+ targeted for 2027, and latency sits in the hundreds of milliseconds for regular transactions, a few seconds for private ones.

ELIMINATES: DEDICATED PRIVACY L1s

**Tab: PROPERTY 02 Succinct verifiability ELIMINATES: FAST-BUT-HEAVY CHAINS**

#### Succinct verifiability {#succinct-verifiability}

PROPERTY 02

Privacy at scale eventually needs clients, on browsers or phones, that verify the chain without borrowing trust from someone else’s server. That requires compact proofs, not replaying everything.

ELIMINATES: FAST-BUT-HEAVY CHAINS

**Tab: PROPERTY 03 ZK-native, end to end ELIMINATES: EVM CHAINS**

#### ZK-native, end to end {#zk-native-end-to-end}

PROPERTY 03

Private computation means proving everything, constantly. Cairo was designed as a language whose execution is cheap to prove; EVM chains run a virtual machine that predates the idea, where every opcode never designed to be proven adds a cost that cannot be optimized away, and Ethereum itself is now converging on the bet StarkWare made in 2018.

ELIMINATES: EVM CHAINS

**Tab: PROPERTY 04 In-protocol proof verification ARRIVED: APRIL 2026 (SNIP-36)**

#### In-protocol proof verification {#in-protocol-proof-verification}

PROPERTY 04

The last missing piece of the proving stack. [The Shinobi upgrade](https://x.com/Starknet/status/2046232796625068334) ([SNIP-36](https://community.starknet.io/t/snip-36-in-protocol-proof-verification/116123)) moved proof verification into consensus itself: a transaction carries its proof, the network checks it as part of ordinary block work, and private transactions went from impractical to seconds and cents.

ARRIVED: APRIL 2026 (SNIP-36)

With all four properties in place, Starknet is now shipping the most complete privacy ecosystem the market has seen, designed against the failure list of the past decade.

## 04 · The most complete privacy ecosystem {#the-most-complete-privacy-ecosystem}

The ecosystem

From first announcement to a live, multi-asset, wallet-native privacy system: in under a year. Here is what is live today, and the foundation it stands on.

**Tab: 01 FOUNDATIONS**

### The foundation everything builds on. {#the-foundation-everything-builds-on}

FEE: ~$0.12 · PAID IN STRK SHIELDED IN SECONDS

#### One pool for all assets

01

STRK, USDC, USDT, ETH, BTC, memecoins: every asset deepens the same crowd.

A first in crypto: STRK, USDC, USDT, ETH, BTC, memecoins... ALL crypto assets in the same pool. Every new user and asset deepens the same crowd.

#### Any amount, no denominations

02

Arbitrary amounts through note splitting and merging, no fixed sizes.

Where Tornado forced fixed sizes and fragmented its crowd, the Starknet pool takes arbitrary amounts through note splitting and merging.

#### Fee: ~$0.12 per action

03

Charged per action, not per amount, and settled in STRK.

Shielding a billion dollars costs the same as shielding a hundred: the fee is charged per action, not per amount. The protocol targets about $0.12 per action and settles it in STRK; the STRK amount floats, adjusted by the protocol as the price moves.

#### Best-in-class UX

04

A few clicks inside Ready or Xverse, settled in seconds.

A few clicks inside Ready or Xverse, settled in seconds. No separate app, no new seed phrase, no protocol to learn.

#### Security-first stack

05

Public whitepaper, OpenZeppelin audit, formal Lean model, Apache 2.0.

Public whitepaper, OpenZeppelin audit, formal Lean model with machine-checked theorems, and fully open source under Apache 2.0.

#### Deep DeFi integration

06

Private swaps, lending, staking and yield, atomic, into live Starknet DeFi.

The pool plugs straight into live Starknet DeFi: private swaps, lending, staking, yield, all atomic, your funds never sitting at a public address in between. And it already reaches other ecosystems: anonymous trading on Polymarket’s liquidity works today, straight from an EVM wallet.

#### A compliance path built in

07

Private to the market, transparent to the law. Section 06 below.

**Tab: 02 WHAT USERS GET**

### What users get, in one wallet. {#what-users-get-in-one-wallet}

ONE WALLET, TWO STATES SAME WALLET, NOTHING TO READ

ASSETS

BTC 1.284 redacted $142,880 redacted

STRK 48,200 redacted $9,640 redacted

ETH 3.10 redacted $11,470 redacted

USDC 12,500 redacted $12,500 redacted

RECENT ACTIVITY

0.4 BTC sent 0x91bb...e07a redacted 2h ago redacted

Swap STRK to USDC 9,000 STRK redacted yesterday redacted

0.85 BTC received 0x4d2c...81fa redacted 6 days ago redacted

DEFI POSITIONS

Lending, Vesu 0.6 BTC supplied redacted 4.1% APY redacted

LP, Ekubo STRK / USDC redacted $8,240 redacted

VISIBLE TO ANYONE WITH THE ADDRESS. SAME TOKENS, SAME WALLET. DISCLOSURE ON LAWFUL REQUEST ONLY. ILLUSTRATIVE. NOT LIVE DATA.

**Tab: 03 ECOSYSTEM**

### Three fronts are building on top of it. {#three-fronts-are-building-on-top}

STARKNET DEFI

Bramble LIVE

wallet · self-custody, starknet-native

Ready LIVE

wallet · self-custody, starknet-native

Xverse LIVE

wallet · self-custody, bitcoin

avnu LIVE

Private swaps against Starknet’s existing public liquidity, routed through avnu.

Ekubo LIVE

Private swaps against Starknet’s existing public liquidity, settled on Ekubo.

Circle USDC LIVE

Private USDC: shielded USDC live on Starknet, highlighted by Circle itself.

Endur LIVE

Liquid staking: private liquid staking positions on Starknet.

Vesu LIVE

defi · lending, borrowing

Troves LIVE

Private yield strategies

ArcX LIVE

Private points trading

Opus LIVE

Private borrowing via shadow accounts

DashX LIVE

Private payments on Starknet.

SuperVega LIVE

Private options trading

Haven LIVE

neobank & payroll · private-neobank, stablecoins, payments

YieldStark LIVE

defi · yield, defi-app

Chance LIVE

ai agents · ai-agents, intent-verification, escrow

Gloam LIVE

Private USDC payments for individuals and teams, with network fees covered by Gloam’s relay.

Zylith TESTNET

Dark pool: a call-auction dark pool on Starknet, order sizes and identities sealed until execution.

OTHER ECOSYSTEMS

OffMarket LIVE

OffMarket on Polymarket: anonymous trading on Polymarket’s liquidity, straight from an EVM wallet.

MORE INTEGRATIONS · COMING

Additional ecosystems and apps connecting to the pool over the coming months. STRK20 as a service: privacy for chains that cannot build it.

FIRST-PARTY PIPELINE

Private Payroll LIVE

StarkWare’s own payroll product on the pool.

Private KYC LIVE

The KYC proof of concept hardened into a product.

Proof of Privacy COHORT 01

The Starknet Foundation’s incubator for teams building on the pool, cohort 01.

Starknet Enclave COMING

Allowing smart contracts to work with encrypted or hidden information without exposing it publicly onchain.

Beam COMING

Pay by phone number: private payments addressed to a phone number, not an 0x address.

Solana & EVM wallets COMING

Allowing Phantom, MetaMask, Rabby, and other wallets to use Starknet’s privacy pool.

Spindle COMING

Solana one-click shielding: one interface for Solana users to shield their assets on Starknet in a few clicks, with bridging, wallet setup, and everything else abstracted away.

Shadow accounts COMING

Fresh Starknet accounts for DeFi created directly from the privacy pool, with no public link to the main account or other shadow accounts.

### Anyone can join the ecosystem, at any time. {#anyone-can-join-the-ecosystem-at-any-time}

#### Privacy SDK & Wallet API {#privacy-sdk-wallet-api}

BUILD

The SDK is live and the Wallet API spec is released.

Link: https://strk20.starknet.io/build

#### STRK20 by Example {#strk20-by-example}

LEARN

How to bring privacy to your specific use case.

Link: https://strk20-by-example.org/

#### The STRK20 RFP {#the-strk20-rfp}

SHIP

What the ecosystem wants built, cataloged.

Link: https://strk20.starknet.io/rfp

## 05 · The pool, measured live. {#the-pool-measured-live}

The pool

Shielded value over time [2](https://starknetthesis.io/privacy#src-pv-2) USD, STACKED BY ASSET, DAILY

[VIEW LIVE](https://starkscan.co/privacy-pool)

[SOURCE: STARKSCAN](https://starkscan.co/privacy-pool) (source: https://strk20-dashboard-production.up.railway.app/agg/shielded-balance, checked 2026-09-20)

Pool composition [2](https://starknetthesis.io/privacy#src-pv-2) USD BY ASSET, LATEST

[VIEW LIVE](https://starkscan.co/privacy-pool)

[SOURCE: STARKSCAN](https://starkscan.co/privacy-pool) (source: https://strk20-dashboard-production.up.railway.app/agg/shielded-balance, checked 2026-09-20)

Public vs private, by app [3](https://starknetthesis.io/privacy#src-pv-3) EACH APP’S PUBLIC FIGURE AND THE SLICE THAT RAN THROUGH STRK20

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/app-flows, checked 2026-11-16)

Observed pool activities [4](https://starknetthesis.io/privacy#src-pv-4) COUNT, ALL-TIME

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/window-ops, checked 2026-11-16)

Transactions [5](https://starknetthesis.io/privacy#src-pv-5) COUNT, DAILY

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/transactions, checked 2026-09-20)

New users [6](https://starknetthesis.io/privacy#src-pv-6) VIEWING-KEY REGISTRATIONS, DAILY + CUMULATIVE

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/registrations, checked 2026-09-20)

Private swap volume [7](https://starknetthesis.io/privacy#src-pv-7) USD, DAILY, LAST 30 DAYS · STARKSCAN OBSERVED

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20.starknet.io/api/dashboard-sync?source=starkscan, checked 2026-11-16)

DeFi volume privately routed [8](https://starknetthesis.io/privacy#src-pv-8) USD BY PROTOCOL, DAILY

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/routed-volume, checked 2026-09-20)

Revenue [9](https://starknetthesis.io/privacy#src-pv-9) PROTOCOL FEES, MEASURED, DAILY + CUMULATIVE

[VIEW LIVE](https://strk20.starknet.io/dashboard)

[SOURCE: STRK20 DASHBOARD](https://strk20.starknet.io/dashboard) (source: https://strk20-dashboard-production.up.railway.app/agg/tvl-history, checked 2026-09-20)

## 06 · Private, not invisible {#private-not-invisible}

The law

Onchain privacy earned its reputation problem: for a decade, private meant nothing to show the regulator. STRK20 was built for the opposite reading: confidential to the market, answerable to the law under a verified lawful request and only within its scope, and the mechanism is published in full.

Entry requires escrowing a viewing key, enforced by the proof itself. By default that key does nothing: it sits sealed in hardware, untouched for the overwhelming majority of users. Under a verified lawful request it can unwind one user’s trail while the rest of the pool stays sealed. And even then, the key only reads: it cannot freeze, cannot seize, cannot spend.

01 · THE POOL

### Protocol-enforced escrow {#lawDesc0}

No escrowed viewing key, no entry: the proof itself enforces it.

02 · THE KEY

### Financial Privacy Inc (FPI) {#lawDesc1}

Sealed in dual hardware enclaves, governed by StarkWare, FPI, and the Starknet Security Council.

03 · THE REQUEST

### Lawful request, defined {#lawDesc2}

Only an authenticated order from a competent authority, on a verified legal basis.

04 · THE DISCLOSURE

### Scoped, and nothing more {#lawDesc3}

The minimum the request covers, re-encrypted to that authority, and nobody else.

And the whole stack is open source under Apache 2.0.

## Privacy is probably the last 100x PvE bet in crypto. Starknet is building the best ecosystem for it. {#privacy-is-probably-the-last-100x}

One pool for every asset, at the lowest fees of any privacy system with real DeFi access: shielded in seconds, straight from the wallet, composable across DeFi, and secured by audits and machine-checked formal proofs.

**Latest Privacy × Starknet news**

- December 23, 2026: [Anthropic Identifies Starknet’s STRK20 as the Closest Match for Its Next-Generation Private Payment Design](https://x.com/Starknet/status/2135656772224630922)
- December 01, 2026: [Gloam integrated STRK20 for private payments](https://x.com/gloamtrade/status/2127749728855060581?s=20)
- November 18, 2026: [Xverse has now integrated multisig support with the STRK20 privacy pool](https://x.com/StarkWareLtd/status/2122752089285706110?s=20)
- November 11, 2026: [In just a couple of months, Starknet built the most complete privacy ecosystem in crypto](https://x.com/StarkWareLtd/status/2120518952027820446?a=Xo0UFydw5eDcUaP1mWQ&s=20)
- November 09, 2026: [OffMarket launched its Polymarket activity checker](https://x.com/StarkWareLtd/status/2119824596752818179?s=20)
- November 4, 2026: [Starkzap has integrated STRK20, bringing shielded balances, private transfers, and private DeFi to its complete money toolkit](https://x.com/StarkWareLtd/status/2117973758321529054?a=1cGmgnI9r3nnEu2v9MA&s=20)
- October 28, 2026: [Private Collateral Deposits, Borrowing, and Staking on Opus](https://x.com/OpusMoney/status/2115430234334109719?a=PFKml3ugSuq07japfDY&s=20)
- October 27, 2026: [Private points trading on ArcX](https://x.com/arcxtrade/status/2115067918073675799)
- October 23, 2026: [Private unstaking on Endur](https://x.com/endurfi/status/2113602032120807880)
- October 21, 2026: [Private Options trading on SuperVega](https://x.com/StarkWareLtd/status/2112831778612457513)
- October 20, 2026: [Bramble Launch: A New Wallet Built by the Starknet Foundation, Offering Opt-In Privacy Directly Within the Wallet](https://x.com/Bramble_fi/status/2112559547370123549)
- October 20, 2026: [Private Yield Generation on Troves](https://x.com/trovesfi/status/2112523981374849385)
- October 14, 2026: [Private LPing on Ekubo](https://x.com/EkuboProtocol/status/2110365017136890229)
- October 13, 2026: [Shadow Accounts Launch, Enabling Private DeFi on Starknet](https://x.com/StarkWareLtd/status/2110007213331026343)
- October 7, 2026: [StarkWare is hosting the biggest privacy event in Singapore during TOKEN2049](https://x.com/StarkWareLtd/status/2104477784106012893?s=20)
- October 5, 2026: [Private Neobank with Haven](https://x.com/Haven_Hn_/status/2107168430646493252)
- September 23, 2026: [Private swaps are now live on Ekubo](https://x.com/StarkWareLtd/status/2102675296520634537?s=20)
- September 23, 2026: [Private and Verifiable AI Agent Transactions on Chance](https://x.com/Chance_/status/2102801957094126053)
- September 21, 2026: [Winners of the STRK20 hackathon announcement](https://x.com/StarkWareLtd/status/2102047013122785723?s=20)
- September 7, 2026: [$1M milestone reached in shielded assets.](https://x.com/StarkWareLtd/status/2096915397861875736?s=20)
- September 4, 2026: [Private Payroll, live on DashX](https://x.com/DashXHQ/status/2095874895779635617)
- August 25, 2026: [Offmarket public launch](https://x.com/OffMarketcx/status/2092235796313235523)
- August 13, 2026: [STRK20 Private Sprint Launch](https://x.com/StarkWareLtd/status/2087909823425773957)
- July 29, 2026: [For the first time in DeFi, anyone can privately stake their assets](https://x.com/endurfi/status/2082443538055499931)
- July 24, 2026: [Ledger now supports STRK20 shielding through Ready Wallet](https://x.com/Starknet/status/2080660560321138797?s=20)
- July 23, 2026: [The Formal Verification of the STRK20 Privacy Pool Is Now Open Source](https://x.com/StarkWareLtd/status/2080277557967298987)
- July 21, 2026: [Private swaps, powered by avnu, are now live on Starknet](https://x.com/StarkWareLtd/status/2079493825018437696)
- Jul 16, 2026: [The privacy vision](https://x.com/Lyskey/status/2077720558616052219)
- July 16, 2026: [STRK20s by Example is now live, helping developers build with STRK20s](https://x.com/StarkWareLtd/status/2077766022703222882?s=20)
- Jul 15, 2026: [Privacy SDK + Wallet API released](https://x.com/Starknet/status/2077362949199720450)
- Jul 14, 2026: [STRK20 compliance, explained](https://x.com/Starknet/status/2076987212005319079)
- Jul 13, 2026: [Privacy on top of Polymarket](https://x.com/OffMarketcx/status/2076652614612124018)
- Jul 10, 2026: [$500K in the pool](https://x.com/Starknet/status/2075527570775482417)
- Jul 1, 2026: [Proof of Privacy: cohort 01](https://x.com/StarknetFndn/status/2072317100891537457)
- Jun 25, 2026: [Private USDC](https://x.com/USDC/status/2070175190831833264)
- Jun 23, 2026: [Private KYC use case](https://x.com/StarkWareLtd/status/2069369750942093745)
- Jun 16, 2026: [Private Payroll use case](https://x.com/StarkWareLtd/status/2066857395528036643)
- Jun 9, 2026: [STRK20s launch](https://x.com/Starknet/status/2064375302957289598)
- May 12, 2026: [strkBTC live](https://x.com/Starknet/status/2054170013783994832)
- Apr 23, 2026: [Private BTC staking](https://x.com/Starknet/status/2047260339176145350)
- Apr 20, 2026: [Starknet v0.14.2: native privacy](https://x.com/Starknet/status/2046232796625068334)
- Mar 12, 2026: [STRK20 whitepaper](https://x.com/Starknet/status/2032079305363058785)
- Mar 10, 2026: [STRK20s announced](https://x.com/Starknet/status/2031339399015804954)
- Mar 3, 2026: [Why Starknet is the best privacy stack](https://x.com/Starknet/status/2028763127391662139)
- Mar 3, 2026: [Why Starknet is the best privacy stack (thread)](https://x.com/StarkWareLtd/status/2028763001982005745)
- Feb 26, 2026: [strkBTC announced](https://x.com/Starknet/status/2027005853488832975)
- Feb 17, 2026: [EY x Starknet privacy](https://x.com/StarkWareLtd/status/2023781524382867469)
- Jan 28, 2026: [Zypherpunk hackathon: results](https://x.com/Starknet/status/2016421080127185268)
- Dec 26, 2025: [Private perps on Paradex](https://x.com/paradex/status/2000680628329812320)
- Nov 13, 2025: [Zypherpunk hackathon](https://x.com/Starknet/status/1988976091525169513)
- Nov 3, 2025: [Stwo launches](https://x.com/Starknet/status/1985331381614915971)
- Oct 13, 2025: [Privacy becomes the focus](https://x.com/StarkWareLtd/status/1977681198425280960)
- 2018: [StarkWare founded, STARKs published](https://x.com/StarkWareLtd/status/2058381265884033264)
- 2014: [The Zerocash whitepaper](https://eprint.iacr.org/2014/349)

## Sources {#sources-privacy}

The live figures in section 05 come from the endpoints below, fetched in your browser. The date is the last time a person checked that each one still returns what the card says.

1. STRK20 dashboard API: [pool summary](https://strk20-dashboard-production.up.railway.app/agg/pool-summary). Used for total shielded value, protected assets and pool users in the row above the charts. Checked 2026-09-20.
2. STRK20 dashboard API: [shielded balance](https://strk20-dashboard-production.up.railway.app/agg/shielded-balance). Used for shielded value over time and pool composition. Checked 2026-09-20.
3. STRK20 dashboard API: [app flows](https://strk20-dashboard-production.up.railway.app/agg/app-flows), [DefiLlama, Vesu TVL](https://api.llama.fi/tvl/vesu), [DefiLlama, avnu volume](https://api.llama.fi/summary/aggregators/avnu), [DefiLlama, Polymarket volume](https://api.llama.fi/summary/dexs/polymarket-international). Used for public vs private, by app. Checked 2026-11-16.
4. STRK20 dashboard API: [pool operations](https://strk20-dashboard-production.up.railway.app/agg/window-ops). Used for observed pool activities. Checked 2026-11-16.
5. STRK20 dashboard API: [transactions](https://strk20-dashboard-production.up.railway.app/agg/transactions). Used for daily private transactions. Checked 2026-09-20.
6. STRK20 dashboard API: [registrations](https://strk20-dashboard-production.up.railway.app/agg/registrations). Used for new users, as viewing-key registrations. Checked 2026-09-20.
7. STRK20 dashboard: [dashboard sync, Starkscan observed](https://strk20.starknet.io/api/dashboard-sync?source=starkscan). Used for private swap volume and volume swapped. Checked 2026-11-16.
8. STRK20 dashboard API: [routed volume](https://strk20-dashboard-production.up.railway.app/agg/routed-volume). Used for DeFi volume privately routed. Checked 2026-09-20.
9. STRK20 dashboard API: [fee history](https://strk20-dashboard-production.up.railway.app/agg/tvl-history). Used for revenue chart, measured protocol fees. Checked 2026-09-20.
10. STRK20 dashboard API: [lifetime revenue](https://strk20-dashboard-production.up.railway.app/agg/lifetime-revenue). Used for revenue and private transaction cost in the row above the charts. Checked 2026-11-16.
11. STRK20 dashboard API: [lifetime volume](https://strk20-dashboard-production.up.railway.app/agg/lifetime-volume). Used for gross pool flow. Checked 2026-11-16.
12. STRK20 dashboard API: [lifetime conversions](https://strk20-dashboard-production.up.railway.app/agg/lifetime-conversions). Used for private staking. Checked 2026-11-16.

---

Source page: https://starknetthesis.io/privacy · Index for agents: https://starknetthesis.io/llms.txt · Site as JSON: https://starknetthesis.io/thesis.json
