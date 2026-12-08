# How short-video recommendation systems treat posting time, and how often to post (TikTok, Instagram Reels, Facebook Reels, YouTube Shorts)

Research note on method: the session's network blocked page fetches from almost every relevant host (tiktok.com, transparency.meta.com, about.fb.com, buffer.com, techcrunch.com all failed DNS). So these notes rest on search-engine summaries of the pages cited, not on full reads. Primary-source wording below is quoted as the search results reported it. Items marked "secondhand" were only found in third-party blogs. Before quoting the wording in the final report, check it against the primary pages.

## 1. What the platforms themselves say about ranking and posting time

### Takeaway
None of the four platforms names posting time as a ranking signal for short video. All of them rank on each viewer's predicted interest and engagement (watch-through, shares/sends, likes, comments). The one time-related signal Meta discloses openly is freshness: Meta says its systems now push same-day Reels much harder than before, so recency matters on Meta. Clock time of day does not.

### Cited Findings
**TikTok**
- TikTok's official explainer ("How TikTok recommends videos #ForYou", June 2020, still linked from the newsroom) says recommendations come from user interactions (likes, shares, follows, comments, content created, videos watched to the end or skipped), video information (captions, sounds, hashtags) and device/account settings (language, country). TikTok gives no exact weights. — [TikTok Newsroom](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/); [TechCrunch, 2020](https://techcrunch.com/2020/06/18/tiktok-explains-how-the-recommendation-system-behind-its-for-you-feed-works)
- TikTok says it deliberately mixes in content from outside a user's known interests, including videos that have not gathered many likes. — [TikTok Newsroom](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/); [TikTok Transparency Center, recommendation system](https://www.tiktok.com/transparency/recommendation-system/?lang=hi)
- That explainer is from 2020. TikTok's later newsroom updates (2021 diversification; June 2025 For You updates and controls) describe feed controls, not a change in ranking inputs. — [TikTok Newsroom, Dec 2021](https://newsroom.tiktok.com/an-update-on-our-work-to-safeguard-and-diversify-recommendations?lang=en); [TikTok Newsroom, June 2025](https://newsroom.tiktok.com/more-ways-to-discover-new-content-and-creators-you-love-ca?lang=en-CA)

**Instagram Reels**
- Instagram says it has no single algorithm; Feed, Stories, Explore and Reels each have their own ranking. — [Social Media Today on Instagram's explainer](https://www.socialmediatoday.com/news/instagram-shares-new-explainer-on-how-its-feed-reels-and-stories-algorithm/651705/)
- Mosseri (2023, reported) named the main Reels predictions: the chance a viewer reshares, watches to the end, likes, and visits the audio page. Posting time is not among them. — [Mubert summary (secondhand)](https://mubert.com/blog/?p=5485); [exchange4media](https://www.exchange4media.com/digital-news/how-instagram-ranks-posts-adam-mosseri-explains-the-algorithm-150488.html)
- Mosseri's 2021 explainer reportedly called "time of posting" an important signal, but for **Feed** (recency among followed accounts), not Reels. — [InVideo (secondhand, attribution ambiguous)](https://invideo.io/blog/best-time-to-post-on-instagram)
- Mosseri is widely reported as saying post timing "doesn't matter much" and that there is "no universal best time to post". He reportedly suggests posting just before your followers are most active and checking Insights. One source dates the "no universal best time" remark to a reel or Threads post on 16 June 2026. I found no primary transcript, and the secondary sources disagree on wording and date. — [Shopify](https://www.shopify.com/blog/time-post-instagram); [Organics Growth](https://www.organicsgrowth.com/post/best-time-to-post-on-instagram); [Kontentino](https://www.kontentino.com/blog/does-scheduling-instagram-posts-hurt-reach/)
- Mosseri is also reported as saying scheduling a post through a tool does not hurt its reach. — [Kontentino](https://www.kontentino.com/blog/does-scheduling-instagram-posts-hurt-reach/)

**Facebook and Instagram, Meta-wide freshness**
- Meta Q1 2026 earnings call (29 April 2026): same-day posts now make up more than 30% of recommended Reels on both Instagram and Facebook, "more than double the levels one year ago". — [Meta Q1 2026 earnings call transcript (PDF)](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
- Meta Q4 2025 call: systems surface over 25% more Reels published that day than in the prior quarter (Facebook). — [Motley Fool transcript, Q4 2025](https://www.fool.com/earnings/call-transcripts/2026/01/28/meta-meta-q4-2025-earnings-call-transcript/)
- Meta Q2 2026 call: over half of recommended content in Instagram **Feed** is now less than one day old, more than double a year earlier. — [Meta Q2 2026 earnings call transcript (PDF)](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
- Meta defines "unconnected" content as Feed content not from friends, followed Pages or joined Groups. In its Widely Viewed Content Report, 36.6% of US Facebook Feed views in Q2 2026 came from in-Feed recommendations (39.0% in Q1 2026). — [Meta Widely Viewed Content Report](https://transparency.meta.com/reports/widely-viewed-content-report/?amp=)
- Reported (secondhand): views and watch time for **original** Facebook Reels roughly doubled in H2 2025 year on year, and duplicated or lightly edited reposts are deprioritised. — [SocialPilot](https://www.socialpilot.co/blog/facebook-algorithm); [Hashmeta](https://hashmeta.com/insights/facebook-algorithm-changes-2025)
- Meta publishes Reels ranking "system cards" (transparency.meta.com/features/explaining-ranking/fb-reels and /ig-reels), but this session could not fetch them, so their current list of signals is not checked here.

**YouTube Shorts**
- YouTube Shorts product lead Todd Sherman (Creator Insider, "YouTube Shorts Algorithm — Explained!", Aug 2023), as summarised by TechCrunch: time of day "is also not a factor to optimize for, with the exception of someone focused on news." — [TechCrunch, 25 Aug 2023](https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/); [Shortimize summary](https://www.shortimize.com/blog/best-time-to-post-youtube-shorts)
- Sherman is reported as describing watch time as a proxy for value, refined by "valued watch time" measured with viewer surveys. — [Fliki (secondhand)](https://fliki.ai/blog/youtube-shorts-algorithm)
- Shopify notes YouTube has not published how upload time affects Shorts ranking. — [Shopify](https://www.shopify.com/blog/best-time-to-post-youtube-shorts)
- Measurement change: from 31 March 2025, a Shorts "view" counts every start or replay with no minimum watch time. The old measure was renamed "engaged views", which still drives YPP eligibility and revenue. — [vidIQ](https://vidiq.com/blog/post/youtube-shorts-algorithm/)

### Inferences
- The official story is the same on all four platforms: relevance and engagement per viewer, not the hour of posting. Time of day mainly decides how many of your *followers* are online for the first wave. That matters less when most distribution goes to non-followers.
- The Meta freshness push (2025–26) is the main development that cuts the other way. On Facebook and Instagram, a Reel's chance of being recommended now leans more heavily on its first day. Day of posting therefore matters more than it did, but there is still no evidence that a particular clock time is favoured.
- The YouTube statement is from 2023. I found nothing more recent that contradicts it, but nothing confirms it either.

### Gaps
- Could not read the TikTok Transparency Center page, the Meta Reels system cards or the Instagram ranking explainer in full (hosts blocked). The current signal lists are unverified.
- No primary transcript found for Mosseri's "timing doesn't matter much" / "no universal best time" remarks.
- Facebook Reels: no recent executive statement found that specifically addresses posting time.

## 2. Does early engagement (first 30–60 minutes) still matter, and how long do videos keep being distributed?

### Takeaway
All four platforms test new videos on a small audience first and widen distribution if the video holds attention. A strong first few hours speeds this up, but nothing says it is a hard gate. TikTok and YouTube Shorts videos often keep collecting views for days or weeks. Meta's 2025–26 freshness push concentrates Reels distribution in the first day.

### Cited Findings
- YouTube's liaison is reported as saying that, for Shorts, "Waiting 24 to 48 hours is no different than waiting 24 to 48 seconds or weeks or months". Blogs summarising the Creator Insider episode say Shorts are tested with small audiences and recommended over days and weeks based on viewer response, not upload hour. — [Shortimize (secondhand)](https://www.shortimize.com/blog/best-time-to-post-youtube-shorts); [Schedulenchill (secondhand)](https://schedulenchill.com/blog/best-time-to-post-youtube-shorts)
- One summary of the same episode says posting while your audience is active can get a Short seen *sooner*, but YouTube has not seen posting time make a real difference to long-term views. — [Shortimize (secondhand)](https://www.shortimize.com/blog/best-time-to-post-youtube-shorts)
- YouTube tests Shorts with small audiences first and widens reach if they perform. If early viewers do not engage, views can stall. — [vidIQ](https://vidiq.com/blog/post/youtube-shorts-algorithm/); [Buffer, YouTube Shorts algorithm](https://buffer.com/resources/youtube-shorts-algorithm/)
- TikTok: a 2026 panel analysis of 464 million TikTok views reports that the median watched video was 5.5 days old, only 17–24% of watched content was under a day old, and half was under 9 days old. Provenance and method are unclear. — [State of the Feed (vantezzen)](https://wrapped.vantezzen.io/state-of-the-feed)
- TikTok (secondhand): a study of 100 For You videos found only 13% were posted within the previous 24 hours. Original not located. — [Revid / Fliki summaries](https://www.revid.ai/blog/tiktok-algorithm-explained)
- TikTok (vendor): Metricool's 2026 study of 2.3M posts found the For You feed drove 72.7% of views. Sources citing the same data say 96% of a post's reach arrived within 10 days. — [summarised in Post.buzz](https://post.buzz/blog/tiktok-analytics-metrics); [Fliki](https://fliki.ai/blog/tiktok-algorithm)
- Instagram/Facebook: same-day posts are over 30% of recommended Reels, double a year earlier (Meta Q1 2026). Over half of recommended Instagram Feed content is under a day old (Q2 2026). — [Meta Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf); [Meta Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
- Instagram Trial Reels (launched Dec 2024) are shown to non-followers first. Mosseri says they will "get less reach, almost always" because followers don't see them. He says to judge a trial against other trials on sends, likes and watch time. Instagram reported in June 2025 that 40% of creators using Trial Reels posted more often. — [Meta Newsroom, Trial Reels](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers/); [Instagram Creators blog](https://creators.instagram.com/blog/instagram-trial-reels); [Planoly](https://www.planoly.com/blog/do-trial-reels-work-research)
- Loomly argues that a burst of interactions right after publishing does not lift a Reel higher in individual users' feeds. — [Loomly](https://www.loomly.com/blog/when-to-post-instagram-reels)
- Counter-evidence on timing: Adobe's analysis of 22,125 Reels found posts in peak hours had 15% more likes, 19% more views and 51% more comments (correlational, vendor). — [Adobe Express](https://www.adobe.com/express/learn/blog/best-times-to-post-instagram-reels)

### Inferences
- "First 30–60 minutes decides everything" is folklore. No platform says it. Early response matters because it feeds the test-audience stage, and on YouTube and TikTok a slow start can still pick up later.
- On Meta (Facebook and Instagram Reels), the 2026 freshness push means most recommendation reach probably comes in the first ~24 hours. Posting when the local audience is awake (UK daytime or evening, not 2am) is a sensible precaution, though not a proven ranking factor.
- For a local roofer, TikTok and YouTube Shorts videos can keep earning views for 1–2 weeks (TikTok) or longer (YouTube, especially via search). An "evergreen" how-to video is worth more than precise timing.

### Gaps
- No platform-published data on lifespan curves for Shorts, Reels or TikToks.
- The TikTok age-of-view figures come from sources with unclear methods. I found no peer-reviewed or TikTok-published figure.
- No independent data separating Facebook Reels lifespan from Instagram Reels lifespan.

## 3. How search and SEO change the importance of timing

### Takeaway
Search traffic is driven by intent, not by when a video was posted, so search-friendly captions, spoken keywords and on-screen text extend a video's life well beyond its first day. That matters most on YouTube, then TikTok. Instagram and Facebook are still mainly recommendation-driven.

### Cited Findings
- TikTok uses video information such as captions, sounds and hashtags (and keywords) to understand and match content. — [TikTok Newsroom](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/)
- Blogs on YouTube timing advise that Shorts are surfaced over days and weeks based on viewer response, and that search and relevance matter more than upload hour. — [Schedulenchill (secondhand)](https://schedulenchill.com/blog/best-time-to-post-youtube-shorts); [SocialPilot](https://www.socialpilot.co/insights/best-time-to-post-on-youtube)

### Inferences
- A local business answering common questions ("how much does a roof repair cost in [town]", "signs you need a new flat roof") can get search views months later on YouTube and TikTok whenever it was posted. This weakens the case for optimising timing for that kind of content.
- Topical or seasonal content (storm damage after a named storm) is time-sensitive in the opposite sense: post it as quickly as possible, whatever the hour.

### Gaps
- I did not find a 2025–26 primary source quantifying the share of TikTok or Instagram views that come from search. Instagram's 2025 change letting public professional-account posts appear in Google results, and the growth of TikTok search, need verifying with primary sources. They were not confirmed in this session.
- No data on how much of YouTube Shorts traffic comes from search versus the Shorts feed.

## 4. How often a small business should post

### Takeaway
The best large datasets (Buffer, 2025) show reach per post rising with frequency on both Instagram and TikTok. The gains are modest, and Buffer's own data scientist puts them down mostly to more chances of a hit. For a small local business, 3–5 Reels/TikToks a week is the data-backed target, and 1–2 a week still works if kept up consistently. Consistency also correlates strongly with engagement.

### Cited Findings
- Instagram (Buffer, Aug 2025, 2.1M posts from 102K accounts): compared with 1–2 posts/week, 3–5 posts/week gives ~12% more median reach per post, 6–9 gives ~18%, and 10+ gives ~24%. More frequent posting also brings faster follower growth. Buffer calls 3–5/week the "sweet spot". — [Buffer, How often to post on Instagram](https://buffer.com/resources/how-often-to-post-on-instagram/)
- TikTok (Buffer, Oct 2025, 11.4M posts from 150K+ accounts): compared with 1/week, 2–5/week gives ~17% more views per post, 6–10 gives ~29%, and 11+ gives ~34%. Buffer recommends 2–5 times a week. Buffer's data scientist: "Posting more helps — but mostly because it increases your chances of getting lucky." — [Buffer, How often to post on TikTok](https://buffer.com/resources/how-often-should-you-post-on-tiktok/)
- Buffer's consistency study reports that consistent posters get up to 5x more likes, comments and shares. — [Buffer, consistent posting study](https://buffer.com/resources/consistent-posting-study)
- Caveat from Buffer: its benchmarks describe typical performance in its dataset, not universal standards. They are correlational, and accounts that post more may differ in other ways. — [Buffer, State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement/)
- Mosseri is reported as saying Trial Reels let creators post more without "bothering people who followed you with too much content". — [Planoly / Tubefilter summaries](https://www.tubefilter.com/2025/01/23/instagram-trial-reels-growth-hacking-creator-economy/amp/)
- YouTube Shorts: blogs say consistency matters more than perfect timing. — [SocialPilot](https://www.socialpilot.co/insights/best-time-to-post-on-youtube)

### Inferences
- For a UK roofer with few followers: aim for 3–5 short videos a week, cross-posted to TikTok, Instagram Reels, Facebook Reels and YouTube Shorts. If that is too much, 2–3 a week kept up reliably beats bursts.
- Because Facebook reportedly favours *original* Reels, post the native file to each platform rather than reposting another platform's download with its watermark.

### Gaps
- I found no frequency study for Facebook Reels or YouTube Shorts as robust as Buffer's Instagram and TikTok data.
- No frequency data specific to small, local or service-business accounts. All large studies mix account types and sizes.
- Hootsuite, Later, Metricool, Socialinsider and Rival IQ frequency figures were not retrieved in this session.

## 5. Platform tools for finding an account's own best time

### Takeaway
Each platform shows when *your* audience is online, but the reports need a professional account and usually a minimum audience: TikTok's follower activity and Instagram's "Most active times" both need about 100 followers. A new local account may see empty charts at first. Until then, use generic UK times (local morning, lunch and evening) and switch to your own data once it appears.

### Cited Findings
- **TikTok Analytics:** available to Creator or Business accounts (sources disagree on whether personal accounts now get it), and at least one video must be posted. The **Followers** tab, which holds follower activity by hour and day, needs 100+ followers and stays empty below that. Path: Creator Tools > Analytics > Followers. — [Buffer, TikTok analytics guide](https://buffer.com/resources/tiktok-analytics/); [Sociality.io](https://sociality.io/blog/tiktok-analytics/); [Socialync](https://www.socialync.io/blog/best-time-to-post-tiktok-instagram-youtube)
- **Instagram Insights, "Most active times":** needs a professional (Business or Creator) account with at least 100 followers. Path: Insights > Total followers > Most active times, by hour and day. Meta labels these metrics as estimates. Sources disagree on the window: roughly the last week vs the last 28 days. — [Slidy Creator, citing Meta Business Help Center](https://slidycreator.com/blog/instagram-most-active-times-followers/); [Progression Agency](https://progressionagency.com/instagram-most-active-times)
- **Meta Business Suite Planner (Facebook and Instagram):** once Meta has enough audience data, the Planner suggests "Active times" based on the Page's audience activity, reportedly from the previous 7 days. Scheduling range is reported as 20 minutes to 29 days ahead; one source says 75 days. — [ContentStudio](https://contentstudio.io/blog/meta-business-suite); [Postfaster](https://postfaster.app/articles/meta-business-planner); [Hootsuite](https://blog.hootsuite.com/how-to-schedule-facebook-posts/)
- **YouTube Studio, "When your viewers are on YouTube":** in Analytics > Audience. It shows when the channel's viewers are on YouTube by day and hour, in local time. — [Socialync](https://www.socialync.io/blog/best-time-to-post-tiktok-instagram-youtube); [Shortimize](https://www.shortimize.com/blog/best-time-to-post-youtube-shorts)
- Generic third-party "best times" conflict widely (e.g. Buffer finds Friday 4–7pm best for Shorts; another roundup says weekday evenings 6–10pm). Several sources say your own analytics are the only reliable guide. — [Buffer, best time to post on YouTube](https://buffer.com/resources/best-time-to-post-on-youtube/); [Blogging Wizard](https://bloggingwizard.com/best-time-post-youtube-shorts/)

### Inferences
- These tools show when *followers* are online. Most short-video reach for a small account goes to non-followers, so the tools matter less than they appear to. They are useful mainly for the first-wave audience and on Meta, where the first day counts more.
- For a new UK account, a sensible process: switch each account to Business or Creator now, post at reasonable UK hours, and check these reports once the account passes ~100 followers.

### Gaps
- YouTube Studio's minimum data threshold for the "When your viewers are on YouTube" report was not found.
- Exact current Meta Business Suite "Active times" eligibility rules (minimum followers or data) were not found. Sources only say "when Meta has enough audience data".
- TikTok and Instagram help-centre pages could not be fetched to confirm the 100-follower thresholds directly. They are confirmed only via secondary guides, one of which cites Meta's Business Help Center.
