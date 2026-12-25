# Bitcoin on Starknet: BTC Staking, strkBTC and BTCFi

Stake BTC natively on Starknet for a fixed 25% of staking power, hold strkBTC in public or private mode, then lend, borrow and trade it. Live BTC figures.

- Page: https://starknetthesis.io/btcfi
- Last modified: 2026-12-25
- Author: Lyskey
- Disclosure: Website made for educational purposes only. This is not financial advice. Always DYOR. A personal project, not affiliated with or endorsed by StarkWare. All views expressed here are my own.
- Live numbers: Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.
- Section anchors are written {#id}: append #id to the page URL to cite a section.

Bitcoin’s next chapter

## Bitcoin is the best asset to hold. It’s time to make it the best to use. {#bitcoin-is-the-best-asset-to}

More than $960B in capital sitting idle. Starknet gives Bitcoin what it lacks: DeFi, privacy and a post-quantum path. And Bitcoin helps secure Starknet in return. (source: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true, checked 2026-12-24)

[See the DeFi stack](https://starknetthesis.io/btcfi#a-complete-defi-stack-built-for) [See what is live](https://starknetthesis.io/btcfi#native-btc-staking-a-first-for)

- 1,017.5 BTC on Starknet
- 381.7 BTC staked
- 158.4 strkBTC supply

Bitcoin secures. Starknet builds.

Problem

## Bitcoin’s unfinished mission {#bitcoins-unfinished-mission}

Bitcoin’s base layer was never built to be used at scale, only to be held. That is what leaves the hardest money ever made sitting idle.

### Not expressive {#not-expressive}

Bitcoin’s scripting layer was intentionally limited: no smart contracts, no lending markets, no automated strategies

everything advanced is built elsewhere

### Not quantum-resistant {#not-quantum-resistant}

In December 2026, AI models at Anthropic and OpenAI found weaknesses in some of the cryptography that protects the internet. Both labs and Cloudflare pulled their own migrations forward, to as soon as 2027

the ultimate store of value cannot afford to wait

### Not private {#not-private}

public by default: every balance, counterparty and transaction is permanently traceable, and one address linked to an identity exposes the whole financial history

spending, payroll and DeFi positions cannot stay private

Satoshi noted in 2010 that ZK proofs could make Bitcoin "much better."

### Not scalable enough {#not-scalable-enough}

slow blocks, fee spikes, a handful of transactions per second

Bitcoin’s base layer was never designed for global financial activity at scale

What it costs

### The market risk if Bitcoin stays idle. {#the-market-risk-if-bitcoin-stays}

#### Centralized wrappers dominate {#centralized-wrappers-dominate}

WBTC and its alternatives control most Bitcoin in DeFi. These rely on custodians, legal agreements, and institutional trust, the exact model Bitcoin was built to replace.

#### Trust assumptions everywhere {#trust-assumptions-everywhere}

Bridges introduce layers of custodial risk. Without a trustless settlement path, "Bitcoin DeFi" remains a marketing claim built on the same fragile infrastructure as traditional finance.

#### Fragmented liquidity {#fragmented-liquidity}

Bitcoin’s capital is scattered across dozens of chains with no unified DeFi layer. This reduces efficiency, increases friction, and splits ecosystems that should compound on each other.

<1%

Less than 1% of all Bitcoin participates in DeFi. At today’s market cap, that is more than $960B in capital sitting idle. Bitcoin is the largest pool of capital in crypto, yet most of it remains financially inactive. Not because demand is missing, but because the infrastructure doesn’t exist yet. (source: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true, checked 2026-12-24) (source: https://www.spark.money/research/btcfi-bitcoin-defi-landscape-2026, checked 2026-12-24)

## 02 · Why the moment is now {#why-the-moment-is-now}

Catalyst

**Tab: DEMAND**

Demand signal

### Bitcoin holders want more than HODLing {#bitcoin-holders-want-more-than-hodling}

The desire is real and growing: borrow against BTC, access stablecoins, earn yield, preserve privacy, get better UX, all without giving up custody, security, or the values that made Bitcoin worth holding in the first place.

**Tab: CAPITAL**

Technical unlock

### Institutional capital is arriving, and it wants to work {#institutional-capital-is-arriving-and-it}

With spot ETFs and corporate treasuries, Bitcoin has entered the balance sheets of the largest financial players in the world. This capital does not want to sit idle: it wants secure, non-custodial ways to earn, collateralize, and deploy BTC. The demand is institutional-grade. What’s missing is institutional-grade infrastructure.

**Tab: URGENCY**

Urgency

### Quantum risk is pricing in now {#quantum-risk-is-pricing-in-now}

Capriole estimates that Bitcoin may already be trading with a 20% quantum discount factor for 2026. This is alarming for a specific reason: Bitcoin is notoriously slow to upgrade, often taking years to reach consensus on any change, while AI is now shortening the timeline. In December 2026, AI models at Anthropic and OpenAI found weaknesses in some of the cryptography that protects the internet. The roadmap is now 2027: both labs and Cloudflare pulled their own migrations forward to that year. The clock is already running, and Bitcoin has the least room to wait.

**Tab: WINDOW**

Strategic window

### The technology to fix Bitcoin is finally ready {#the-technology-to-fix-bitcoin-is}

What was research a decade ago is now production-grade. STARK proofs are battle-tested, account abstraction is live, and protocol-level privacy has reached production. After more than ten years of building the exact stack Bitcoin needs, the pieces finally exist at the same time. This is the moment where solving Bitcoin’s limitations moves from theory to execution.

The deeper risk

The deeper risk is that Satoshi’s original vision never gets fulfilled. Bitcoin was never meant to be only digital gold.

If Bitcoin stays idle, or its use gets captured by opaque intermediaries, the asset survives, but its founding promise to billions of people quietly dies.

## 03 · Bitcoin stays Bitcoin. Starknet adds the rest: DeFi, privacy, and quantum security. {#bitcoin-stays-bitcoin-starknet-adds-the-rest}

How Starknet fixes it

Bitcoin’s base layer is capped at around 7 transactions per second, by design, and that’s a feature, not a bug: it keeps Bitcoin decentralized and secure. But it means everyday use of BTC has to happen somewhere else. Its fees are also unpredictable, spiking as high as ~$128 during the April 2024 halving. Starknet gives BTC that room: a capacity of about 1,000 TPS as of August 2026, a roadmap toward 10,000+, and fees around $0.01.

**Table: Bitcoin and Starknet, throughput capacity and cost per transfer over time**

| Date | Starknet throughput capacity, TPS | Bitcoin base layer, TPS | Bitcoin cost per transfer | Starknet cost per transfer | Status |
| --- | --- | --- | --- | --- | --- |
| September 2022 | 1 | about 7 | about $1 to $3 | $0.24 | realized |
| March 2023 | 5 | about 7 | about $1 to $5 | $0.22 | realized |
| December 2023 | 18 | about 7 | about $2 to $15 | $0.05 | realized |
| April 2024 (halving) | 70 | about 7 | spiked to about $128 average | $0.02 | realized |
| 2025 | 85 | about 7 | volatile, about $1 to $22 | under $0.01 | realized |
| August 2026 | about 1,000 capacity, about 140 times Bitcoin’s ceiling | about 7 | volatile, unpredictable | under $0.01 | realized |
| 2027 and beyond | 10,000 and above | about 7 | volatile, can spike far higher | under $0.01 | projection |

strkBTC · privacy

### Public by default. Private by choice. {#public-by-default-private-by-choice}

strkBTC is a Bitcoin-backed token on Starknet with optional privacy: public like any ERC-20 by default, or shielded, with balances and transfers hidden. Today it is backed by a transparent [federation](https://starknetthesis.io/btcfi#federation) of five institutions: Near Intents, Xverse, Luganodes, Twinstake and UTXO. It is the first Bitcoin-backed asset with optional privacy, built on [STRK20](https://starknetthesis.io/privacy), Starknet’s protocol-level privacy primitive. In private mode the full Starknet DeFi stack stays reachable, lend, borrow, trade and stake, without broadcasting your positions, balances and strategies to the entire world.

Public strkBTC

Behaves like a standard ERC-20. Fully composable across all of Starknet DeFi: swaps, lending, LPing, staking, and everything built next.

Shielded strkBTC

Balances and transfers are hidden from public view, with DeFi still accessible from inside the shielded state. Users prove validity without revealing sensitive financial information. Powered by STARK proofs.

strkBTC · quantum

### Quantum-secure before Q-day. {#quantum-secure-before-q-day}

QSB

Quantum-Safe Bitcoin, the design proposed by StarkWare’s Avihu Levy: a concrete way to make Bitcoin post-quantum secure without a soft fork. [The QSB proposal](https://x.com/avihu28/status/2042287457530478720)

First quantum-safe Bitcoin transaction

StarkWare executed the first quantum-safe transaction on Bitcoin mainnet, proving a post-quantum path for Bitcoin itself. Preparing it cost about $320. By 12 October 2026 an open challenge had brought that [to about $59](https://x.com/StarkWareLtd/status/2109651021622354225), and on 1 December 2026 StarkWare reported a new open-source format that could cut it [to as little as $3](https://x.com/StarkWareLtd/status/2127824803210076403). [The transaction](https://x.com/StarkWareLtd/status/2092742830170968205)

Roadmap

Starknet has [published a roadmap](https://x.com/StarkWareLtd/status/2071935303963861074) to end-to-end quantum security, covering the protocol surfaces that still need to migrate. Account Abstraction is making migration as smooth as one click: a user can move to a post-quantum secure signature in one transaction rather than waiting for a protocol hard fork. [How Starknet handles quantum risk](https://starknetthesis.io/quantum)

Track record

### Built by an OG team. A decade of scaling breakthroughs. {#built-by-an-og-team-a}

For more than a decade, again and again, what StarkWare shipped became the standard the rest of the industry later adopted, from the first production STARK prover to protocol-level privacy. Ten years of cryptographic firsts, now converging on Bitcoin.

- 2018: STARK. StarkWare introduced STARK-based proving systems into production-grade blockchain infrastructure. STARKs are uniquely suited to combine privacy, scalability and post-quantum security in one system.
- 2019: Production-grade prover. Launched production-grade proving infrastructure, proving that validity proofs could move beyond research papers and become real infrastructure for applications.
- 2019: Validium. Brought Validium-based scaling to production: off-chain data availability secured by on-chain validity proofs, for higher throughput at lower cost.
- 2020: L2 rollup StarkEx. StarkEx became the first L2 validity system used in production, powering high-throughput applications like dYdX, ImmutableX and Sorare.
- 2020: Proof aggregation SHARP. SHARP, StarkWare’s proof aggregation system, let many applications and transactions share proving infrastructure efficiently.
- 2021: General-purpose ZK rollup Starknet. Starknet launched as a permissionless, general-purpose ZK rollup, where developers can build any application using Cairo.
- 2022: Recursive proving & L3s. Recursive proving and L3 architectures opened the door to proof aggregation, application-specific scaling and more modular execution models.
- 2024: Circle STARK & Stwo. The next-generation prover Stwo uses a field much friendlier to Bitcoin Script constraints, making STARK verification on Bitcoin realistic. A key step toward a trustless Bitcoin bridge.
- 2024: L2 staking. Advanced L2 staking and decentralized infrastructure, moving Starknet toward deeper decentralization.
- 2025: Dual-token consensus (STRK & BTC). Introduced a dual-token consensus mechanism where STRK and BTC secure the network together, bringing Bitcoin into Starknet’s security model.
- 2025: Decentralized sequencer architecture. Decentralized sequencer architecture and the transition toward full decentralization of the network.
- 2026: STRK20. Protocol-level privacy for ERC-20 assets, with strkBTC as the first major expression of the privacy roadmap. Bitcoin, made private and programmable.

The bridge roadmap

### BTCFi-ready today. Fully trustless tomorrow. {#btcfi-ready-today-fully-trustless-tomorrow}

This is the road for the bridge that brings BTC to Starknet. Bitcoiners can already use the full DeFi stack on Starknet through a transparent, community-vetted federation. From there, every phase of the bridge strips away trust assumptions, all the way to a fully trustless bridge once Bitcoin can verify STARK proofs natively.

Phase 1 · Now

Federation

strkBTC backed by a transparent federation: Near Intents, Xverse, Luganodes, Twinstake, UTXO. Trust assumptions are explicit and public. (source: https://x.com/Starknet/status/2052321138852704283, checked 2026-09-12)

Live

Phase 2 · Next

BitVM

Trust-minimized verification without fraud proofs. Only one honest party needed. Working with Alpen Labs on a BitVM-based bridge for Starknet. (source: https://x.com/Starknet/status/1978445862171726204, checked 2026-09-12)

In progress

Phase 3 · Research

ColliderVM

Bitcoin-native stateful computation without fraud proofs. Same trust model as BitVM2 but capital-efficient: operators reimbursed immediately.

Research

Endgame

OP_CAT

The endgame. If activated, Bitcoin could verify STARK proofs natively, enabling a fully trustless bridge. And this isn’t theory: a Circle-STARK verifier was [demonstrated on an OP_CAT-enabled Bitcoin signet in July 2024](https://starkware.co/blog/general-computation-on-bitcoin/) by Weikeng Chen and Pingzhou Yuan’s Bitcoin Wildlife Sanctuary project, with StarkWare collaborating, and the [implementation is still actively developed](https://github.com/Bitcoin-Wildlife-Sanctuary/bitcoin-circle-stark).

Endgame

The BTCFi ecosystem

### A complete DeFi stack. Built for Bitcoin. {#a-complete-defi-stack-built-for}

Onboard from Bitcoin, Lightning or any EVM chain, then put BTC to work across a Bitcoin-focused DeFi stack: staking, lending, trading, liquidity, perps, yield.

19 protocols 3 categories

#### All wallets, bridges and protocols {#btcfiEcoTitle}

Wallets

Wallet

[Bramble](https://x.com/Bramble_fi/status/2112559547370123549)

Wallet

[Xverse](https://x.com/xverse)

Wallet

[Ready](https://x.com/ready_co)

Wallet

[Braavos](https://x.com/myBraavos)

Bridges

Bridge

[StarkGate](https://x.com/StarkWareLtd)

Bridge

[Atomiq Labs](https://x.com/atomiqlabs)

Bridge

[Layerswap](https://x.com/layerswap)

Bridge

[Near Intents](https://x.com/near_intents)

Bridge

[Rhino.fi](https://x.com/rhinofi)

Bridge

[RocketX](https://x.com/RocketXexchange)

Bridge

[Stargate Finance](https://x.com/StargateFinance)

Bridge

[LayerZero](https://x.com/LayerZero_Core)

Bridge

[Hyperlane](https://x.com/hyperlane)

Bridge

[Garden](https://x.com/gardenfi)

Bridge

[ShapeShift](https://x.com/ShapeShift/status/2111155216368148847)

DeFi protocols

DeFi protocol

[BTCFi Portal](https://strkbtc.starknet.io/)

Every BTC yield opportunity on Starknet in one place: staking, liquidity, lending and borrowing rates across Endur, Ekubo and Vesu, updated daily.

Yield Portal

DeFi protocol

[avnu](https://x.com/avnu_fi)

Best trading execution across Starknet. Private fee payments via Paymaster for strkBTC swaps.

Swap DCA

DeFi protocol

[Ekubo](https://x.com/EkuboProtocol)

Most capital-efficient AMM on the market.

Swap Liquidity provision

DeFi protocol

[Vesu](https://x.com/vesuxyz)

Lend BTC, borrow stablecoins, one-click loop strategies.

Lending Borrowing

DeFi protocol

[Endur Finance](https://x.com/endurfi)

Liquid BTC staking. Earn staking yield while staying liquid for DeFi.

Stake Liquid stake

DeFi protocol

[Troves](https://x.com/trovesfi)

Advanced one-click DeFi strategies for Bitcoiners.

Yield farming

DeFi protocol

[Forge Yields](https://x.com/ForgeYields)

Cross-chain yield strategies from Starknet, powered by Hyperlane.

Yield farming

DeFi protocol

[Opus](https://x.com/OpusMoney)

Borrow the CASH stablecoin against BTC collateral.

Borrowing Stablecoin

DeFi protocol

[Sats Terminal](https://x.com/SatsTerminal/status/2108228673002524678)

Self-custodial app to buy BTC, borrow against it and earn on stablecoins.

Borrowing Yield

### Native BTC staking, a Bitcoin first {#native-btc-staking-a-first-for}

Since late 2025, Bitcoin can be [staked natively on Starknet](https://dashboard.endur.fi/stake) to help secure the network and earn rewards. It was the first time Bitcoin holders could natively stake BTC to help secure another network. BTC and STRK stake together, at a protocol-fixed 25% and 75% of total staking power. (sources: https://www.starknet.io/blog/starknet-2025-year-in-review/, https://x.com/Starknet/status/1973055375298408500, checked 2026-12-24)

Because rewards come from protocol economics, this yield is sustainable and tied directly to [STRK’s economy](https://starknetthesis.io/strk): as more STRK is staked, and as STRK appreciates, BTC staking rewards grow with it.

Reward share, fixed by protocol

25% BTC Consensus weight, monetary security

75% STRK Network economics, reward engine

[Stake on Starknet](https://dashboard.endur.fi/stake)

One security budget, staked together

Bitcoin security

### Secured by Bitcoin, twice. {#secured-by-bitcoin-twice}

Starknet is its own network. It does not settle on Bitcoin and does not depend on the Bitcoin network. Bitcoin helps secure it in two ways: BTC stakers today, and Bitcoin miners on the proposed base layer.

Today

BTC stakers

Since late 2025, Bitcoin holders can stake BTC natively to help secure Starknet. BTC holds a protocol-fixed 25% of staking power, STRK the other 75%. [How BTC staking works](https://starknetthesis.io/btcfi#native-btc-staking-a-first-for) (source: https://www.starknet.io/blog/starknet-2025-year-in-review/, checked 2026-12-24)

Source: [Starknet 2025 year in review](https://www.starknet.io/blog/starknet-2025-year-in-review/)

Live

Proposed

Bitcoin miners

[Starknet L1](https://starknetthesis.io/l1), the base layer StarkWare proposed on 3 December 2026, would be secured by proof-of-work merged mining with Bitcoin. Each hash a miner makes would count toward Bitcoin and Starknet L1 at the same time: same hardware, no extra energy, and Starknet L1 block rewards paid in STRK on top of the Bitcoin rewards. Starknet L1 would still verify its own blocks and follow its own chain, without depending on the Bitcoin network. (sources: https://l1.starknet.io/L1/blog/starknet-l1-consensus-and-finality, https://github.com/starkware-libs/starknet-l1, checked 2026-12-24)

Status: merged mining proposed on 22 December 2026. The public node code mines with a simulated Bitcoin job, and real mining pools are not connected yet. Testnet is targeted for mid-January 2027, mainnet for the first quarter of 2027.

Sources: [Starknet, Consensus and Finality](https://l1.starknet.io/L1/blog/starknet-l1-consensus-and-finality) [node code](https://github.com/starkware-libs/starknet-l1) [dates on /quantum](https://starknetthesis.io/quantum#base-layer)

Proposed

Live on-chain

### Bitcoin on Starknet, by the numbers. {#bitcoin-on-starknet-by-the-numbers}

BTC already at work on Starknet today. These figures are live and growing.

1,017.5 · BTC on Starknet network · ≈ $50.9M (link: https://www.bitcoinlayers.org/layers/starknet)

381.7 · BTC staked · ≈ $19.1M (link: https://dashboard.endur.fi/)

158.4 · strkBTC supply · ≈ $7.9M (link: https://voyager.online/contract/0x0787150e306e6eae6e3f79dea881770e8bbff2c1b8eb490f969669ee945b3135)

Encrypted strkBTC · Data unavailable (link: https://starkscan.co/privacy-pool)

**Latest Bitcoin × Starknet news**

- 22 December, 2026: [Starknet L1 would be secured by proof-of-work merged mining with Bitcoin](https://l1.starknet.io/L1/blog/starknet-l1-consensus-and-finality)
- 1 December, 2026: [Reduction in the cost of preparing a quantum-safe Bitcoin tx from $60 to $3](https://x.com/StarkWareLtd/status/2127824803210076403?s=20)
- October 16, 2026: [Launch of Starknet's VIP Program, Offering Exclusive Benefits to the Largest STRK and strkBTC Holders](https://x.com/StarknetFndn/status/2111095078345396707)
- October 13, 2026: [Starknet's BTCFi Portal Launch, Bringing All BTCFi Opportunities on Starknet into One Place](https://x.com/Starknet/status/2110038309460472250?s=20)
- 12 October, 2026: [A quantum-safe Bitcoin transaction now costs ~$59, an 82% reduction driven by developers and AI agents](https://x.com/StarkWareLtd/status/2109651021622354225)
- October 8, 2026: [Integration of Vesu’s Bitcoin Vault into Sats Terminal](https://x.com/SatsTerminal/status/2108228673002524678)
- May 7, 2026: [The members of the federation behind strkBTC have been announced](https://x.com/Starknet/status/2052321138852704283)
- May 2026: [strkBTC launch: the first Bitcoin-backed asset with built-in privacy](https://x.com/Starknet/status/2054170013783994832)
- February 2026: [How Starknet plans to bring privacy to Bitcoin with strkBTC](https://x.com/Starknet/status/2027005853488832975)
- February 2026: [Starkzap launch: a TypeScript SDK allowing anyone to integrate Bitcoin use cases into their apps in minutes](https://x.com/Starknet/status/2026296109191086190)
- February 2026: [EVM wallets can now access some of the best BTCFi yield opportunities on Starknet](https://x.com/Starknet/status/2021222147624980774)
- November 2025: [Launch of a dedicated BTCFi website, bringing Starknet's entire Bitcoin offering into one place](https://x.com/Starknet/status/1994028599322574992)
- October 2025: [Launch of the Starknet Earn Portal: one-click access to some of the best BTCFi yield strategies from other chains](https://x.com/Starknet/status/1980620222588408221)
- October 2025: [Partnership between Alpen Labs and StarkWare to build a BitVM-based bridge for Starknet](https://x.com/Starknet/status/1978445862171726204)
- September 2025: [Launch of Bitcoin staking: the first time Bitcoiners can natively stake their BTC to help secure another network](https://x.com/Starknet/status/1973055375298408500)
- September 2025: [BTCFi launch: the biggest DeFi campaign ever launched on Starknet, fully built around Bitcoin](https://x.com/Starknet/status/1972894325596922347)
- July 2025: [Bitcoin's leading wallet announced its Starknet integration](https://x.com/Starknet/status/1940041793506025974)
- May 2025: [Asset Runes launch: an innovative feature allowing Bitcoiners to access ERC-20 assets without leaving the Bitcoin network](https://x.com/Starknet/status/1927439802175037460)
- April 2025: [Introduction of ColliderVM: a breakthrough enabling stateful computation on Bitcoin without fraud proofs](https://x.com/StarkWareLtd/status/1910317337301152034)
- March 2025: [First announcement of a concrete user-centric plan around Bitcoin](https://x.com/Starknet/status/1899460308814716946)
- July 2024: [Release of the OP_CAT research fund](https://x.com/StarkWareLtd/status/1814257739159498792)
- July 2024: [First-ever ZK proof verified on Bitcoin Signet](https://x.com/StarkWareLtd/status/1813619696538939455)
- June 2024: [StarkWare announcing its plan to expand Starknet to Bitcoin](https://x.com/StarkWareLtd/status/1797985467666940265)
- 2013: [Eli Ben-Sasson, co-founder of StarkWare, presenting ZK as a solution for scaling Bitcoin](https://x.com/StarkWareLtd/status/1823680832311271897)

---

Source page: https://starknetthesis.io/btcfi · Index for agents: https://starknetthesis.io/llms.txt · Site as JSON: https://starknetthesis.io/thesis.json
