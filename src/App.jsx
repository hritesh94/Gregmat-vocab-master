import React, { useState, useMemo } from 'react';
import { BookOpen, Brain, ChevronLeft, CheckCircle, XCircle, RotateCcw, Trophy, List, Search, LogOut } from 'lucide-react';

// COMPACT DATA STORAGE: ["word", "definition", "sentence"]
// This format allows us to store all 32 groups (~960 words) efficiently.
const rawGreData = {
  "Group 1": [
    ["abound", "be present in large quantities", "In the tropical rainforest, exotic species of birds and insects _______ in every layer of the canopy."],
    ["amorphous", "lacking structure; unclear", "Her initial draft was an _______ collection of ideas that needed significant organization."],
    ["austere", "strict and stern; lacking luxury", "The monk lived an _______ life in a small stone cell, owning nothing but his robes."],
    ["belie", "give a false impression of; mask", "His calm, smiling face served to _______ the intense anxiety he felt before the performance."],
    ["capricious", "having varying moods; fickle", "The stock market can be _______, with prices soaring and plummeting for no apparent reason."],
    ["cerebral", "intellectual; focused on learning", "He prefers _______ films that challenge his understanding of philosophy rather than mindless action."],
    ["congenial", "likable and friendly", "The host's _______ nature made even the most introverted guests feel welcome."],
    ["conspicuous", "easily noticed; obvious", "The neon-green building was _______ amidst the rows of gray and brown warehouses."],
    ["cursory", "lacking effort; without care", "A _______ glance at the report was enough to see that the data was riddled with errors."],
    ["daunting", "scary or frightening; seeming impossible", "Climbing Mount Everest is a _______ task that requires years of preparation."],
    ["deify", "look up to someone as a god", "In some cultures, ancient kings were _______ and worshipped long after their deaths."],
    ["didactic", "meant for teaching; educational", "The children's book was _______, teaching them about sharing through a simple story."],
    ["disseminate", "distribute or circulate broadly", "The internet allows news to _______ globally within a matter of seconds."],
    ["feasible", "likely to be achieved; practical", "With current technology, building a city on Mars is not yet _______."],
    ["flout", "break a rule without guilt", "He chose to _______ the company's dress code by wearing flip-flops to the board meeting."],
    ["homogeneous", "composed of similar parts; alike", "The neighborhood was _______, consisting entirely of identical brick houses."],
    ["humdrum", "boring; unlikely to excite", "She quit her _______ office job to travel the world in search of adventure."],
    ["insipid", "without flavor; lacking energy", "The soup was so _______ that he had to add a significant amount of salt and pepper."],
    ["loquacious", "likely to talk a lot, wordy", "The _______ taxi driver talked non-stop from the airport to the hotel."],
    ["misanthropic", "having a distaste for humans and society", "The _______ old man lived alone on the hill and refused to speak to his neighbors."],
    ["misnomer", "a misleading or inaccurate name", "Calling the large, aggressive dog 'Tiny' was definitely a _______."],
    ["negligent", "lacking care or attention", "The landlord was sued for being _______ after failing to fix the leaking roof for months."],
    ["obsequious", "excessively submissive to authority", "The _______ assistant complimented the boss on everything, hoping for a promotion."],
    ["placate", "decrease someone's anger", "She tried to _______ the crying baby with a warm bottle of milk."],
    ["proclivity", "a fondness or liking for something", "He has a _______ for spicy food, always adding hot sauce to his meals."],
    ["puerile", "immature and childish", "His _______ pranks were funny in high school but annoying in a professional workplace."],
    ["quixotic", "excessively visionary; unfeasible", "His _______ plan to build a theme park in the desert without funding was doomed to fail."],
    ["spendthrift", "someone who spends money recklessly", "The _______ won the lottery but lost it all within a year due to lavish spending."],
    ["taciturn", "of few words; speaking little", "The cowboy was _______, replying to questions with only a nod or a grunt."],
    ["wary", "exercising caution; careful", "After being burned once, she was _______ of investing in the stock market again."]
  ],
  "Group 2": [
    ["adulterate", "damage the quality of; corrupt", "The company was fined for trying to _______ the olive oil with cheaper seed oils."],
    ["advocate", "support; be in favor of", "She is a fierce _______ for environmental protection, frequently speaking at meetings."],
    ["aggrandize", "enhance one's power or standing", "The leader sought to _______ himself by building massive monuments in his own honor."],
    ["alacrity", "eagerness to do something", "The new intern accepted every task with _______, showing up early to learn more."],
    ["ambivalent", "having conflicting emotions; unsure", "He felt _______ about the promotion; he wanted the money but dreaded the stress."],
    ["ameliorate", "improve a bad feeling or situation", "The new laws were designed to _______ the working conditions in the factory."],
    ["amenable", "receptive to change; open", "He was surprisingly _______ to suggestions from even the most junior staff members."],
    ["anachronistic", "of the wrong time or era", "The movie's use of a smartphone in a 1920s setting was highly _______."],
    ["audacious", "bold; unafraid of risks; rude", "The explorer's _______ plan to cross the desert alone shocked his peers."],
    ["avaricious", "greedy; always wanting more", "The _______ CEO was never satisfied, even after his company reached record profits."],
    ["banal", "unoriginal and dull; lacking creativity", "The pop song's lyrics were _______, repeating the same tired phrases about love."],
    ["benign", "harmless; kind hearted", "The doctor reassured the patient that the tumor was _______ and required no surgery."],
    ["brazen", "shameless and excessively forward", "The thief was so _______ that he stole the watch in broad daylight."],
    ["calumny", "slander and defamation", "The politician's reputation was ruined by the _______ spread by his opponents."],
    ["candid", "honest; without deception", "In a _______ interview, the actor spoke openly about his struggles with fame."],
    ["castigate", "scold someone harshly", "The coach began to _______ the team for their lack of effort during the first half."],
    ["caustic", "hostile and bitter; corrosive", "Her _______ sense of humor often offended people who didn't know she was joking."],
    ["construe", "understand something subjectively", "Please do not _______ my silence as agreement; I am simply thinking."],
    ["contrite", "feeling regretful or guilty", "The _______ child apologized profusely for breaking the vase."],
    ["convoluted", "difficult to understand or follow", "The instruction manual was so _______ that we couldn't figure out how to assemble the shelf."],
    ["covet", "strongly desire; yearn for", "It is natural to _______ the success of others, but one should focus on their own goals."],
    ["craven", "lacking bravery; weak-kneed", "The _______ soldier hid in the trench while his comrades charged the enemy."],
    ["decorum", "politeness and proper behavior", "The judge demanded strict _______ in her courtroom at all times."],
    ["deft", "highly proficient; skilled", "With _______ movements, the surgeon repaired the delicate nerve endings."],
    ["demur", "hesitate or object; express doubt", "She chose to _______ when asked to lead the project, citing her lack of experience."],
    ["derivative", "based on someone else's work", "The movie was criticized as _______, copying the plot of a famous classic."],
    ["desiccate", "dry out; remove all moisture", "The intense heat began to _______ the soil, turning the farm into a dust bowl."],
    ["diatribe", "an angry rant; verbal abuse", "He launched into a furious _______ against the new parking regulations."],
    ["incredulous", "doubtful and disbelieving", "She listened with an _______ expression as he told his unbelievable story."],
    ["ingenuous", "naive and lacking experience", "The _______ tourist was easily tricked into paying double for the taxi ride."]
  ],
  "Group 3": [
    ["abate", "decrease in intensity; lessen", "The storm began to _______ after midnight, allowing the floodwaters to recede."],
    ["abjure", "strongly reject (an idea); forgo", "To become a citizen of the new country, he had to _______ his loyalty to his former king."],
    ["anomalous", "differing from what is normal", "The scientist noted an _______ result that didn't fit the expected pattern."],
    ["antipathy", "profound hostility or hatred", "There has always been a deep _______ between the two rival families."],
    ["arcane", "comprehended by very few; secret", "The professor spent years studying _______ rituals from lost civilizations."],
    ["arduous", "very challenging; needing effort", "The hikers completed an _______ journey through the dense mountain terrain."],
    ["artless", "naive; simple; lacking skill", "Her _______ charm made her a favorite among those who valued honesty."],
    ["ascetic", "strict and lacking luxury", "Living an _______ life, the hermit stayed in a cave and ate only what he could forage."],
    ["assuage", "decrease a negative feeling", "The manager tried to _______ the customer's anger by offering a full refund."],
    ["betray", "unknowingly disclose or reveal", "Her shaking hands began to _______ the nervousness she was trying so hard to hide."],
    ["bucolic", "associated with tranquil rural life", "The painting depicted a _______ scene of sheep grazing in a sunlit meadow."],
    ["burgeon", "quickly increase or grow", "The small startup began to _______ after receiving a massive investment."],
    ["cacophonous", "extremely noisy; grating", "The kindergarten band practice was _______, with every child playing a different rhythm."],
    ["canonize", "treat like a god; venerate", "Fans often _______ their favorite rock stars, treating them as if they can do no wrong."],
    ["censure", "strongly criticize or disapprove", "The board voted to _______ the CEO for his unethical business practices."],
    ["chicanery", "using deception to attain a goal", "He used financial _______ to hide the company's debts from investors."],
    ["coalesce", "bring elements together; unite", "The diverse groups began to _______ into a unified political movement."],
    ["cogent", "persuasive and clear", "The lawyer presented a _______ argument that convinced the jury of his client's innocence."],
    ["compelling", "persuasive; attracting interest", "The novel was so _______ that I finished it in a single sitting."],
    ["contend", "argue a point; compete", "I would _______ that the policy is flawed, even if others disagree."],
    ["copious", "existing in great supply", "He took _______ notes during the lecture to ensure he wouldn't miss a detail."],
    ["cosmopolitan", "highly diverse; sophisticated", "London is a _______ city where you can hear hundreds of languages spoken."],
    ["deference", "high regard and respect", "He bowed in _______ to the Queen as she entered the room."],
    ["desultory", "unplanned; without enthusiasm", "He made a _______ attempt to clean his room, moving a few piles of clothes before quitting."],
    ["diffident", "reserved or shy", "The _______ student rarely raised her hand, even when she knew the answer."],
    ["dilatory", "slow; meant to stall", "The lawyer used _______ tactics to delay the trial for as long as possible."],
    ["equivocate", "speak evasively", "When asked about the scandal, the politician began to _______ rather than answer directly."],
    ["polarize", "separate into two opposing groups", "The controversial issue tended to _______ the community into two hostile camps."],
    ["prodigal", "carelessly wasteful", "The _______ son returned home after spending his entire inheritance."],
    ["verbose", "excessively talkative; wordy", "His emails were so _______ that few people bothered to read them to the end."]
  ],
  "Group 4": [
    ["abstain", "avoid taking part in something", "During the vote, she chose to _______ because she felt she didn't have enough information."],
    ["approbation", "appreciation toward someone", "The artist smiled, soaking in the _______ of the crowd after the unveiling."],
    ["cherish", "greatly love or protect something", "I will always _______ the memory of our summer vacations together."],
    ["corroborate", "lend support to; bolster", "The video evidence seemed to _______ the suspect's claim that he was not at the scene."],
    ["disparate", "different or contrasting", "The group was composed of people with _______ backgrounds, from farmers to bankers."],
    ["emulate", "imitate someone or something", "She tried to _______ her mentor's leadership style in her new role."],
    ["enervate", "sap energy; fatigue", "The hot, humid weather served to _______ the runners, slowing their pace."],
    ["ephemeral", "extremely short lasting", "Fashion trends are often _______, popular for a month and then forgotten."],
    ["fervid", "excessively energetic or eager", "The candidate's _______ supporters rallied outside the hall for hours."],
    ["garrulous", "tending to talk too much", "The _______ passenger next to me told me his entire life story during the flight."],
    ["incendiary", "provocative; causing conflict", "His _______ speech sparked riots across the city."],
    ["inimical", "damaging; hostile", "Excessive sugar consumption is _______ to good dental health."],
    ["intimate", "subtly suggest or imply", "He did not say it directly, but he seemed to _______ that he was planning to resign."],
    ["invigorate", "provide energy or vitality to", "A brisk walk in the cool air helps to _______ me after a long day at a desk."],
    ["mitigate", "diminish negative feelings", "Planting trees can help _______ the effects of urban heat islands."],
    ["obsolete", "no longer useful; outmoded", "Typewriters became largely _______ with the advent of personal computers."],
    ["opaque", "unclear; hard to comprehend", "The contract was filled with _______ legal jargon that confused everyone."],
    ["paradigmatic", "representing the standard example", "Her career is _______ of success achieved through hard work and determination."],
    ["pedantic", "overly concerned with details", "The professor was so _______ that he deducted points for minor formatting errors."],
    ["placid", "calm; free from activity", "The lake was _______, with not a single ripple disturbing the surface."],
    ["polemical", "giving a strong, controversial opinion", "The book was a _______ attack on modern economic theory."],
    ["precipitate", "cause to happen suddenly", "The assassination of the archduke helped _______ the start of the war."],
    ["profundity", "great wisdom or intelligence", "The _______ of the philosopher's insights amazed his students."],
    ["prophetic", "able to correctly predict the future", "His warning about the market crash turned out to be eerily _______."],
    ["prudent", "wise in decision-making", "It is _______ to save a portion of your income for emergencies."],
    ["punctilious", "highly concerned with details", "He was _______ about time, always arriving exactly at the scheduled minute."],
    ["recondite", "obscure and difficult to understand", "The subject matter was so _______ that only a handful of experts understood it."],
    ["scrupulous", "careful with details; moral", "She was _______ in her record-keeping, ensuring every penny was accounted for."],
    ["tranquil", "peaceful; free from activity", "The garden was a _______ retreat from the noise of the city."],
    ["vacillate", "go back and forth with one's view", "He tended to _______ between ordering the steak and the fish."]
  ],
  "Group 5": [
    ["aloof", "not warm or friendly", "The cat remained _______, watching the guests from the top of the bookshelf."],
    ["clangor", "a disturbingly loud noise", "The _______ of the church bells woke everyone in the village."],
    ["conventional", "adhering to established practices", "He bucked _______ wisdom and decided to start his business during a recession."],
    ["debunk", "prove a belief or idea false", "The show creates experiments to _______ common urban legends."],
    ["diminutive", "exceptionally small in size", "The _______ jockey easily guided the large horse around the track."],
    ["discernible", "able to be recognized", "There was no _______ difference between the expensive brand and the generic one."],
    ["enigmatic", "hard to understand; mysterious", "He left an _______ note on the desk that no one could decipher."],
    ["estranged", "emotionally distanced", "She finally reached out to her _______ father after ten years of silence."],
    ["extravagant", "excessive; costly", "The party was _______, featuring ice sculptures and a chocolate fountain."],
    ["fanciful", "highly imaginative; unrealistic", "Her _______ stories about fairies and dragons delighted the children."],
    ["frivolous", "lacking in seriousness; silly", "Spending rent money on video games is a _______ decision."],
    ["heterogeneous", "composed of diverse elements", "The class was _______, with students from over twenty different countries."],
    ["imperious", "arrogant or domineering", "The king's _______ command silenced the room immediately."],
    ["impertinent", "disrespectful or inappropriate", "It was _______ of him to ask his boss how much money she made."],
    ["invasive", "infringing on privacy; spreading", "The surgery was minimally _______, requiring only a small incision."],
    ["irresolute", "uncertain; lacking determination", "The general was _______, delaying the attack until the opportunity was lost."],
    ["laudable", "worthy of admiration", "Her goal to eliminate hunger in her community is truly _______."],
    ["lax", "not diligent; casual", "Security at the event was _______, allowing people to enter without tickets."],
    ["marginalize", "treat as insignificant", "The policy tends to _______ the needs of the rural population."],
    ["panache", "stylish and confident manner", "He wore the bright yellow suit with such _______ that he actually looked good."],
    ["plodding", "moving slowly or laboriously", "The movie was _______, dragging on for three hours with little plot."],
    ["prosaic", "straightforward; unoriginal", "His writing style is _______, focusing on facts rather than poetic descriptions."],
    ["remedial", "serving to correct or cure", "He took a _______ math class to catch up on the basics he missed."],
    ["restive", "demonstrating difficulty staying still", "The crowd grew _______ as they waited for the delayed concert to start."],
    ["sporadic", "happening occasionally", "His attendance at the gym was _______, so he didn't see much progress."],
    ["stigmatize", "label as disgraceful", "We must not _______ those who seek help for mental health issues."],
    ["undermine", "weaken or sabotage", "Constant criticism can _______ a child's self-confidence."],
    ["utterly", "completely; absolutely", "She was _______ exhausted after running the marathon."],
    ["weary", "feeling tired or exhausted", "The _______ travelers finally arrived at the inn after a long day."],
    ["zealous", "intensely passionate", "The _______ volunteer spent every weekend cleaning up the local park."]
  ],
  "Group 6": [
    ["admonish", "scold someone seriously", "The teacher had to _______ the student for constantly interrupting the class."],
    ["aesthetic", "pertaining to beauty", "The designer focused on the _______ appeal of the phone, making it sleek and shiny."],
    ["affectation", "a pretense to impress", "His British accent was an _______; he was actually born in Ohio."],
    ["alleviate", "lessen the intensity", "She took aspirin to _______ the pounding headache."],
    ["analogous", "comparable or similar", "The relationship between a ruler and his subjects is _______ to a father and his children."],
    ["bolster", "lend support or boost", "He needed more data to _______ his weak argument."],
    ["chauvinistic", "excessively biased/patriotic", "His _______ attitude led him to believe his country was superior to all others."],
    ["connoisseur", "a discerning expert", "As a wine _______, he could identify the vineyard just by tasting the vintage."],
    ["dissemble", "hide true feelings", "He tried to _______ his disappointment with a fake smile."],
    ["dogged", "tenacious; unwilling to give up", "Her _______ persistence finally paid off when she solved the cold case."],
    ["dupe", "trick or fool someone", "The scammer tried to _______ the elderly woman into giving him her bank details."],
    ["empirical", "based on observation", "The scientist relied on _______ evidence rather than theoretical models."],
    ["engender", "produce or stimulate", "Respect will _______ trust, while fear will only create resentment."],
    ["entitled", "believing oneself deserving", "The _______ customer demanded to speak to the manager over a 50-cent coupon."],
    ["pertinacious", "stubbornly holding to a belief", "The _______ reporter refused to stop asking questions until he got the truth."],
    ["presumptuous", "overstepping boundaries", "It was _______ of him to announce the engagement before she had even said yes."],
    ["probity", "strong ethical standards", "The judge was known for her _______ and could not be bribed."],
    ["proliferate", "rapidly increase in number", "Rumors began to _______ on social media before the facts were confirmed."],
    ["specious", "seemingly reasonable but wrong", "His argument was _______, sounding logical at first but collapsing under scrutiny."],
    ["spurious", "not genuine; bogus", "The artifact turned out to be _______, a modern forgery sold as an antique."],
    ["subjective", "pertaining to personal feelings", "Taste in art is _______; what one person loves, another might hate."],
    ["subvert", "undermine or weaken", "The rebels tried to _______ the government by spreading propaganda."],
    ["timorous", "nervous; lacking confidence", "The _______ mouse scurried across the floor, afraid of being seen."],
    ["tortuous", "marked by twists; complicated", "The road up the mountain was _______, filled with hairpin turns."],
    ["tractable", "easily managed or controlled", "The dog was _______ and learned new tricks very quickly."],
    ["transient", "not lasting; temporary", "The storm was _______, passing through the town in less than an hour."],
    ["ubiquitous", "being everywhere at once", "Smartphones have become _______ in modern society."],
    ["underscore", "emphasize importance", "The report served to _______ the need for better safety regulations."],
    ["venal", "open to bribery", "The _______ official accepted money to overlook the building code violations."],
    ["venerate", "regard with deep respect", "In many cultures, people _______ their ancestors with special ceremonies."]
  ],
  "Group 7": [
    ["appease", "calm someone down; satisfy", "He bought her flowers to _______ her anger after he forgot their anniversary."],
    ["arbitrary", "determined by chance", "The decision to promote him seemed _______, as he was less qualified than others."],
    ["archaic", "ancient or outmoded", "The laws regarding horse-drawn carriages are _______ in the age of automobiles."],
    ["clamorous", "characterized by loud noise", "The _______ crowd demanded the band return to the stage for an encore."],
    ["dearth", "lack of something", "There is a _______ of affordable housing in the city center."],
    ["explicable", "able to be explained", "The sudden drop in stock price was _______ given the bad news released that morning."],
    ["hyperbole", "exaggeration for effect", "Saying he was 'dying of hunger' was clearly _______."],
    ["immutable", "not capable of change", "The laws of physics are _______ and apply everywhere in the universe."],
    ["indefatigable", "highly determined; untiring", "The _______ campaigner visited every house in the district to get votes."],
    ["indolent", "habitually lazy", "The _______ cat slept in the sun for the entire afternoon."],
    ["insular", "limited in outlook; narrow", "The island community was _______, rarely interacting with outsiders."],
    ["intransigent", "refusing to compromise", "The union remained _______, refusing to accept the new contract offer."],
    ["intrepid", "resolutely fearless", "The _______ reporter went into the war zone to get the story."],
    ["irreverent", "lacking proper respect", "His _______ jokes during the solemn ceremony offended many guests."],
    ["loathe", "dislike greatly", "I _______ the taste of cilantro; it ruins every dish for me."],
    ["malign", "speak evil of; harmful", "She tried to _______ her rival by spreading nasty rumors."],
    ["malleable", "changeable or flexible", "Gold is a _______ metal that can be hammered into thin sheets."],
    ["neophyte", "an amateur or novice", "As a _______ to the game of golf, he struggled to hit the ball straight."],
    ["plastic", "capable of being molded", "The brain is _______, meaning it can reorganize itself after injury."],
    ["platitude", "a trite or banal remark", "He offered a hollow _______ like 'everything happens for a reason' instead of real comfort."],
    ["prescient", "possessing foresight", "Her prediction about the internet changing retail was remarkably _______."],
    ["pristine", "in original, unspoiled state", "The beach was _______, with no footprints in the white sand."],
    ["reproach", "express criticism towards", "Her mother gave her a look of _______ when she saw the messy room."],
    ["robust", "strong and powerful", "The company's _______ profits allowed it to expand into new markets."],
    ["salubrious", "promoting health", "The mountain air was _______, helping him recover from his illness."],
    ["sanction", "authorize or penalize", "The government voted to _______ the use of force to stop the rebellion."],
    ["sedulous", "diligent; detail-oriented", "He was a _______ researcher, checking every fact three times."],
    ["soporific", "causing sleep", "The boring lecture had a _______ effect on the students."],
    ["stern", "harsh or severe in manner", "The principal gave the students a _______ warning about skipping class."],
    ["tendentious", "biased toward a view", "The article was _______, clearly favoring one political candidate over the other."]
  ],
  "Group 8": [
    ["accentuate", "give emphasis to", "The dress was designed to _______ her slim waist."],
    ["conjectural", "pertaining to a guess", "Since we have no data, any conclusion we draw is purely _______."],
    ["convivial", "jovial; fond of feasting", "The atmosphere at the dinner party was _______, with laughter and storytelling."],
    ["decadent", "excessively indulgent", "The chocolate cake was rich and _______, covered in gold leaf."],
    ["egregious", "remarkably bad", "It was an _______ error to leave the safe unlocked overnight."],
    ["evanescent", "vanishing quickly", "The rainbow was _______, disappearing as soon as the sun went behind a cloud."],
    ["flamboyant", "showy and confident", "The singer was known for his _______ costumes and dramatic stage presence."],
    ["forestall", "prevent by advance action", "He tried to _______ the argument by apologizing before she could speak."],
    ["gainsay", "deny or refute", "No one could _______ the fact that she was the most qualified candidate."],
    ["galvanize", "inspire to action", "The speech served to _______ the volunteers to work even harder."],
    ["indiscriminate", "lacking selectivity", "The killer's _______ violence struck fear into the entire community."],
    ["innocuous", "harmless", "The spider looked scary, but it was actually _______."],
    ["momentary", "lasting a brief moment", "He felt a _______ pang of regret before signing the contract."],
    ["mundane", "commonplace; ordinary", "He was tired of his _______ routine of work, eat, sleep."],
    ["nettlesome", "causing irritation", "The _______ regulations made it difficult to start a small business."],
    ["nullify", "render ineffective", "The new law will _______ the previous agreement."],
    ["obviate", "sidestep a problem", "Using a calculator will _______ the need to do complex math in your head."],
    ["omnipresent", "existing everywhere", "The singer's face was _______, appearing on billboards and buses across the city."],
    ["oust", "displace or eject", "The board voted to _______ the chairman after the scandal."],
    ["palpable", "able to be touched/felt", "The tension in the room was _______ as they waited for the verdict."],
    ["perfidy", "act of betrayal", "Benedict Arnold is infamous for his _______ during the Revolutionary War."],
    ["profuse", "abundant; plentiful", "He offered _______ apologies for spilling the wine on her dress."],
    ["pugnacious", "combative; argumentative", "The _______ hockey player spent more time in the penalty box than on the ice."],
    ["sagacious", "demonstrating wisdom", "The _______ old judge was respected for his fair rulings."],
    ["sanguine", "cheerfully optimistic", "Despite the setbacks, he remained _______ about the project's success."],
    ["scant", "meager or minimal", "There was _______ evidence to convict him, so the case was dropped."],
    ["skullduggery", "sneaky/dishonest actions", "The election was marred by accusations of political _______."],
    ["trivial", "of minor significance", "They argued over _______ matters like whose turn it was to wash the dishes."],
    ["utilitarian", "emphasizing practicality", "The building was _______, designed for function rather than beauty."],
    ["vapid", "uninteresting; flat", "The conversation was _______, consisting mostly of gossip about celebrities."]
  ],
  "Group 9": [
    ["boorish", "rude or unrefined", "His _______ behavior at the dinner table embarrassed his wife."],
    ["brook", "tolerate or endure", "The strict teacher would _______ no talking during the exam."],
    ["circumspect", "cautious; wary", "She was _______ about sharing her personal information online."],
    ["comity", "courteous harmony", "The two leaders treated each other with _______ despite their political differences."],
    ["commensurate", "proportionate", "Her salary was _______ with her experience and skills."],
    ["cordial", "warm and sincere", "We received a _______ welcome from our hosts upon arrival."],
    ["deleterious", "having a harmful effect", "Smoking has a _______ effect on the lungs."],
    ["dichotomy", "split into two parts", "There is a distinct _______ between his public persona and his private life."],
    ["edify", "enlighten; teach", "The documentary was intended to _______ viewers about the dangers of pollution."],
    ["elicit", "extract a reply", "The police tried to _______ a confession from the suspect."],
    ["erudite", "possessing great knowledge", "The _______ professor could quote Shakespeare and Plato from memory."],
    ["fecund", "fertile; productive", "The _______ soil of the valley produced excellent crops every year."],
    ["feeble", "weak", "The _______ old man needed a cane to walk."],
    ["felicitous", "well-suited; causing delight", "Her _______ choice of words calmed the tense situation."],
    ["forbear", "refrain from doing", "I had to _______ from laughing when he tripped over his own feet."],
    ["haphazard", "lacking order", "The books were piled in a _______ manner on the floor."],
    ["hodgepodge", "mixture of different things", "The room was a _______ of furniture styles from different eras."],
    ["impede", "obstruct or hinder", "The heavy snow began to _______ the flow of traffic."],
    ["impetuous", "rash or hasty", "His _______ decision to quit his job left him without an income."],
    ["irascible", "easily angered", "The _______ neighbor yelled at anyone who stepped on his lawn."],
    ["mercenary", "motivated by money", "His motives were purely _______; he didn't care about the cause, only the pay."],
    ["meticulous", "exhibiting great care", "She was _______ in her planning, accounting for every possible scenario."],
    ["mordant", "biting or sharply critical", "His _______ wit made him funny but also intimidating."],
    ["outstrip", "surpass", "Demand for the new phone began to _______ supply within days."],
    ["precarious", "uncertain and dangerous", "The vase was placed in a _______ position on the edge of the shelf."],
    ["quirky", "unusual in an endearing way", "She has a _______ sense of style, mixing vintage clothes with modern accessories."],
    ["repudiate", "reject or refute", "He had to publicly _______ the rumors about his involvement in the scandal."],
    ["tact", "skill in handling situations", "She handled the difficult negotiation with great _______ and diplomacy."],
    ["trifling", "lacking significance", "He refused to get upset over such a _______ amount of money."],
    ["turbulent", "full of conflict/chaos", "The flight was _______, with the plane shaking violently in the wind."]
  ],
  "Group 10": [
    ["acumen", "keenness in understanding", "Her business _______ allowed her to turn the failing company into a success."],
    ["antithesis", "direct opposite", "His reckless behavior is the _______ of what we expect from a leader."],
    ["ascribe", "attribute to a cause", "He tried to _______ his failure to bad luck rather than lack of preparation."],
    ["befuddled", "confused; bewildered", "The complex math problem left the student completely _______."],
    ["eschew", "intentionally avoid", "She chose to _______ animal products and follow a vegan diet."],
    ["esoteric", "understood by few", "The discussion revolved around _______ philosophical concepts."],
    ["evasive", "indirect; avoiding", "He gave an _______ answer when asked where he had been all night."],
    ["exculpate", "clear from blame", "The DNA evidence served to _______ the suspect."],
    ["expedite", "speed up a process", "You can pay an extra fee to _______ the shipping of your passport."],
    ["fastidious", "hard to please; detailed", "He is _______ about cleanliness, scrubbing his kitchen floor daily."],
    ["feign", "pretend or simulate", "The opossum will _______ death to escape predators."],
    ["furtive", "sneaky or secretive", "He cast a _______ glance at the answers on his neighbor's test."],
    ["hamper", "obstruct or hinder", "The bad weather threatened to _______ the rescue efforts."],
    ["indispensable", "completely necessary", "A good chef's knife is an _______ tool in any kitchen."],
    ["lament", "express deep sorrow", "The poet wrote a song to _______ the loss of his true love."],
    ["myopic", "short-sighted", "The company's _______ focus on short-term profits hurt its long-term growth."],
    ["nonchalant", "casually calm", "He tried to appear _______, but his sweating palms gave him away."],
    ["partial", "biased toward one side", "The referee was accused of being _______ to the home team."],
    ["pensive", "deep in thought", "She looked _______ as she gazed out the window at the rain."],
    ["portend", "indicate or warn", "Dark clouds often _______ a coming storm."],
    ["provincial", "narrow in perspective", "His _______ attitude annoyed those who had traveled the world."],
    ["rudimentary", "basic or elementary", "He has only a _______ knowledge of French."],
    ["salutary", "beneficial", "The lecture had a _______ effect on the students' behavior."],
    ["sever", "cut off", "He decided to _______ ties with his toxic business partner."],
    ["slight", "treat with disrespect", "She felt a deep _______ when she was not invited to the wedding."],
    ["somnolent", "sleepy or drowsy", "The heavy meal made everyone feel _______."],
    ["stoic", "showing no emotion", "He remained _______ even when hearing the tragic news."],
    ["supersede", "replace", "The new regulations will _______ the old ones next month."],
    ["tout", "promote energeticly", "The company continued to _______ its product as the best on the market."],
    ["wane", "decrease in power/size", "His interest in the hobby began to _______ after a few months."]
  ],
  "Group 11": [
    ["abhor", "detest or hate", "I _______ violence of any kind."],
    ["boisterous", "energetic and noisy", "The _______ crowd cheered loudly for their team."],
    ["chivalrous", "honorable and polite", "It was _______ of him to offer her his coat in the rain."],
    ["churlish", "rude; lacking manners", "It would be _______ to refuse such a generous gift."],
    ["clandestine", "secretive", "They had a _______ meeting in the park at midnight."],
    ["complacent", "smugly self-satisfied", "We cannot afford to be _______ about safety."],
    ["cumbersome", "large and heavy", "The antique furniture was _______ to move."],
    ["debilitating", "weakening", "The disease can be _______ if left untreated."],
    ["deliberate", "think over carefully", "The jury had to _______ for three days before reaching a verdict."],
    ["droll", "amusing in a quirky way", "He has a _______ sense of humor that catches people off guard."],
    ["eccentric", "deviating from convention", "The _______ billionaire lived in a house shaped like a shoe."],
    ["fractious", "quarrelsome; unruly", "The _______ child refused to sit still in church."],
    ["limpid", "clear; transparent", "The water in the tropical bay was _______ and blue."],
    ["mawkish", "overly sentimental", "The movie was criticized for its _______ ending."],
    ["obeisance", "reverence", "The subjects paid _______ to the king."],
    ["ostentatious", "showy; to impress", "She wore an _______ diamond ring to the party."],
    ["panacea", "a perfect cure", "There is no _______ for the country's economic problems."],
    ["perfunctory", "done without effort", "He gave a _______ nod as he passed me in the hall."],
    ["perilous", "risky and hazardous", "The journey across the mountains was _______."],
    ["pervasive", "spreading quickly", "The smell of baking bread was _______ throughout the house."],
    ["preclude", "prevent from occurring", "His injury will _______ him from playing in the finals."],
    ["predilection", "preference or bias", "She has a _______ for spicy food."],
    ["rapacious", "very greedy", "The _______ landlord raised the rent every year."],
    ["relish", "take great pleasure in", "I _______ the opportunity to travel to new places."],
    ["satirical", "mocking; critical", "The article was a _______ take on modern politics."],
    ["sham", "fake; not genuine", "The wedding was a _______ arranged for publicity."],
    ["skirt", "avoid or go around", "He tried to _______ the issue by changing the subject."],
    ["sluggish", "lacking energy", "The economy has been _______ for the past year."],
    ["spartan", "simple; frugal", "His apartment was _______, with only a bed and a chair."],
    ["truculent", "aggressively combative", "The _______ customer started a fight with the waiter."]
  ],
  "Group 12": [
    ["acrimonious", "bitter in tone", "The divorce settlement was _______."],
    ["belligerent", "argumentative; aggressive", "The drunk man became _______ and started yelling."],
    ["beneficent", "kind and charitable", "The _______ donor gave millions to the hospital."],
    ["canny", "shrewd and cautious", "She is a _______ investor who rarely loses money."],
    ["cavalier", "overly casual; unconcerned", "He has a _______ attitude towards his studies."],
    ["distressed", "nervous or sad", "The animal appeared _______ by the loud noises."],
    ["dwindling", "decreasing steadily", "The _______ population of the rare bird is a concern."],
    ["eclipse", "overshadow or surpass", "The new model will _______ the old one in sales."],
    ["encyclopedic", "thorough; comprehensive", "He has an _______ knowledge of baseball history."],
    ["exacerbate", "make worse", "Scratching the rash will only _______ it."],
    ["exasperated", "severely irritated", "The teacher was _______ by the students' constant talking."],
    ["fungible", "interchangeable", "Oil is a _______ commodity."],
    ["hackneyed", "lacking creativity; overused", "The plot of the movie was _______ and predictable."],
    ["incongruous", "out of place", "The modern sculpture looked _______ in the old church."],
    ["interchangeable", "capable of being swapped", "The parts are _______ between the two machines."],
    ["laconic", "quiet; reserved", "The _______ cowboy said only 'yep' and 'nope'."],
    ["lucrative", "producing money", "He has a _______ business selling vintage cars."],
    ["magisterial", "authoritative", "He spoke with a _______ tone that commanded respect."],
    ["onerous", "burdensome", "The task of cleaning the entire house was _______."],
    ["opprobrium", "public shame", "He faced public _______ after the scandal."],
    ["parsimonious", "extremely stingy", "The _______ man refused to tip the waiter."],
    ["peripheral", "minor importance", "The issue is _______ to the main problem."],
    ["provocative", "causing outrage", "Her outfit was intended to be _______."],
    ["renounce", "reject or give up", "He decided to _______ his title and live as a commoner."],
    ["tempestuous", " turbulent; stormy", "They had a _______ relationship filled with fights."],
    ["tenable", "justifiable", "His theory is no longer _______ in light of new evidence."],
    ["transgression", "violation of a law", "Forgive us our _______s."],
    ["urbane", "refined and sophisticated", "He was an _______ gentleman who loved opera."],
    ["verisimilitude", "appearance of truth", "The novel lacks _______; the characters don't feel real."],
    ["vitiate", "impair or corrupt", "A mistake in the contract could _______ the entire agreement."]
  ],
  "Group 13": [
    ["affinity", "natural liking", "She has an _______ for animals."],
    ["altruistic", "generous; concern for others", "His motives were purely _______."],
    ["baroque", "overly detailed", "The furniture was _______ and covered in gold leaf."],
    ["byzantine", "overly complex", "The tax code is _______ and hard to understand."],
    ["compromise", "weaken or diminish", "Do not _______ your values for money."],
    ["conciliatory", "intended to appease", "He adopted a _______ tone to end the argument."],
    ["countenance", "accept or permit", "I will not _______ such behavior in my house."],
    ["covert", "hidden or secret", "They planned a _______ operation to rescue the hostages."],
    ["credible", "able to be trusted", "She is a _______ witness."],
    ["diffuse", "spread widely", "The scent of flowers began to _______ through the room."],
    ["documentary", "based on real events", "We watched a _______ about the Civil War."],
    ["exhaustive", "thorough", "They conducted an _______ search of the premises."],
    ["exhilarating", "intensely exciting", "The roller coaster ride was _______."],
    ["extraneous", "lacking relevance", "Please remove any _______ details from the report."],
    ["fervor", "intense enthusiasm", "He spoke with religious _______."],
    ["futile", "useless", "Resistance is _______."],
    ["illusory", "based on illusion", "The safety of the fortress was _______."],
    ["invidious", "likely to cause resentment", "He was placed in an _______ position."],
    ["lethargic", "sluggish; tired", "The hot weather made everyone feel _______."],
    ["metaphorical", "symbolic", "The poem uses _______ language."],
    ["mimic", "imitate or copy", "The bird can _______ the sound of a car alarm."],
    ["numinous", "spiritual or divine", "The cathedral had a _______ quality."],
    ["obscure", "not clearly understood", "The reason for his departure remains _______."],
    ["overt", "open and observable", "His hostility was _______."],
    ["pellucid", "transparently clear", "Her writing style is _______."],
    ["perpetuate", "make continue", "He didn't want to _______ the lie."],
    ["rational", "based on reason", "We need a _______ discussion about this."],
    ["scathing", "harshly critical", "She wrote a _______ review of the play."],
    ["subtle", "not obvious", "There was a _______ change in his attitude."],
    ["superficial", "on the surface", "The wound was _______."]
  ],
  "Group 14": [
    ["acquiesce", "agree quietly", "She decided to _______ to their demands."],
    ["adroit", "skillful", "He is an _______ negotiator."],
    ["amend", "make changes to", "Congress voted to _______ the law."],
    ["animus", "strong dislike", "There is no _______ between us."],
    ["apologist", "person who defends", "He is an _______ for the regime."],
    ["astringent", "sharp or harsh", "Her _______ remarks hurt his feelings."],
    ["collaborate", "work together", "We should _______ on this project."],
    ["competent", "having sufficient skill", "He is a _______ mechanic."],
    ["correlate", "show connection", "Smoking is known to _______ with lung cancer."],
    ["deride", "ridicule", "Do not _______ what you do not understand."],
    ["dictate", "give orders", "You cannot _______ how I live my life."],
    ["discreet", "respectful of privacy", "Please be _______ about this matter."],
    ["divorced", "separate from", "The theory is _______ from reality."],
    ["elitist", "believing in superiority", "The club was criticized for being _______."],
    ["exacting", "requiring care", "The standards for the job are _______."],
    ["flummoxed", "bewildered", "He looked completely _______ by the question."],
    ["fruitful", "producing results", "The meeting was _______."],
    ["inborn", "innate", "She has an _______ talent for music."],
    ["polymath", "person with broad knowledge", "Da Vinci was a true _______."],
    ["reticent", "reserved", "He is _______ about his past."],
    ["stringent", "strict", "The safety regulations are _______."],
    ["subservient", "obedient", "He refused to be _______ to his boss."],
    ["surreptitious", "secret", "He took a _______ glance at his watch."],
    ["tantalizing", "arousing desire", "The smell of food was _______."],
    ["tantamount", "equivalent", "His silence is _______ to an admission of guilt."],
    ["torpor", "apathy", "The heat induced a state of _______."],
    ["trenchant", "keen and biting", "His analysis was _______."],
    ["umbrage", "offense", "He took _______ at her comments."],
    ["versatile", "having many uses", "This tool is very _______."],
    ["wayward", "obstinate", "The _______ child ran away."]
  ],
  "Group 15": [
    ["alienate", "make isolated", "His rude behavior will _______ his friends."],
    ["apathy", "lack of interest", "Voter _______ is a problem."],
    ["apropos", "appropriate", "Her remark was _______."],
    ["apt", "suitable", "The description was _______."],
    ["cloak", "conceal", "The fog served to _______ the ship."],
    ["consensus", "general agreement", "We need to reach a _______."],
    ["distort", "mislead", "Do not _______ the truth."],
    ["divergent", "disagreeing", "They have _______ views on the issue."],
    ["elated", "very happy", "She was _______ by the news."],
    ["enchant", "charm", "The music will _______ you."],
    ["entrenched", "firmly ingrained", "The corruption is _______."],
    ["exotic", "foreign", "We visited _______ lands."],
    ["exploitative", "unfair advantage", "The contract was _______."],
    ["foreseeable", "predictable", "The outcome was _______."],
    ["forsake", "abandon", "I will never _______ you."],
    ["gratify", "please", "It will _______ him to know this."],
    ["heed", "pay attention", "You should _______ my warning."],
    ["judicious", "good judgment", "He made a _______ decision."],
    ["lucid", "clear", "His explanation was _______."],
    ["pertinent", "relevant", "Please ask _______ questions."],
    ["propriety", "proper behavior", "He behaved with _______."],
    ["scintillating", "brilliantly clever", "The conversation was _______."],
    ["sensational", "exaggerated", "The news report was _______."],
    ["sophisticated", "cultured", "She is a _______ woman."],
    ["strife", "conflict", "The country is torn by _______."],
    ["understated", "subtle", "Her elegance is _______."],
    ["unscrupulous", "immoral", "He is an _______ businessman."],
    ["veracity", "truthfulness", "I doubt the _______ of his story."],
    ["virulent", "hostile", "The virus is highly _______."],
    ["volatile", "unpredictable", "The market is _______."]
  ],
  "Group 16": [
    ["antedate", "occur before", "Dinosaurs _______ humans."],
    ["banish", "expel", "They voted to _______ him from the tribe."],
    ["bridle", "control", "You must _______ your temper."],
    ["comply", "obey", "You must _______ with the rules."],
    ["crestfallen", "disappointed", "He looked _______ after losing."],
    ["curtail", "restrict", "We must _______ our spending."],
    ["elucidate", "clarify", "Please _______ your point."],
    ["evade", "avoid", "Do not try to _______ the question."],
    ["feckless", "ineffective", "He is a _______ leader."],
    ["fester", "worsen", "Do not let your anger _______."],
    ["iconoclastic", "challenging tradition", "His views are _______."],
    ["immure", "imprison", "They threatened to _______ him."],
    ["improvise", "create spontaneously", "He had to _______ a speech."],
    ["inhibit", "make difficult", "Fear can _______ action."],
    ["inscrutable", "mysterious", "His face was _______."],
    ["lionize", "treat as celebrity", "The press began to _______ him."],
    ["monotonous", "dull", "The job is _______."],
    ["peculiar", "strange", "That is a _______ habit."],
    ["premeditate", "plan beforehand", "The crime was _______."],
    ["profligate", "wasteful", "He is _______ with money."],
    ["reconcile", "restore harmony", "They tried to _______."],
    ["refine", "purify", "We need to _______ the process."],
    ["relinquish", "give up", "He will _______ command."],
    ["ruminate", "ponder", "He began to _______ on the idea."],
    ["skittish", "easily scared", "The horse is _______."],
    ["superfluous", "excessive", "The details are _______."],
    ["synoptic", "summary", "Give a _______ account."],
    ["thorough", "complete", "He did a _______ job."],
    ["visionary", "imaginative", "He is a _______ leader."],
    ["vociferous", "loud", "The protests were _______."]
  ],
  "Group 17": [
    ["acclaim", "praise", "The movie received critical _______."],
    ["ascertain", "find out", "We need to _______ the truth."],
    ["assertive", "confident", "You need to be more _______."],
    ["bogus", "fake", "The claim is _______."],
    ["cataclysmic", "disruptive", "The event was _______."],
    ["circumscribe", "limit", "We must _______ his power."],
    ["complementary", "enhancing", "The colors are _______."],
    ["contentious", "causing disagreement", "The issue is _______."],
    ["disingenuous", "insincere", "He was being _______."],
    ["divulge", "reveal", "Do not _______ the secret."],
    ["dogmatic", "rigid", "He is too _______."],
    ["fallacious", "false", "His logic is _______."],
    ["foolhardy", "reckless", "It was a _______ plan."],
    ["hinder", "obstruct", "Do not _______ me."],
    ["impair", "weaken", "Alcohol will _______ your judgment."],
    ["impugn", "challenge truth", "Do not _______ my honor."],
    ["incessant", "constant", "The noise was _______."],
    ["inclined", "preference", "I am _______ to agree."],
    ["inveterate", "deep-rooted", "He is an _______ gambler."],
    ["miserly", "stingy", "The old man was _______."],
    ["patent", "obvious", "It was a _______ lie."],
    ["petulant", "irritable", "He was acting _______."],
    ["pithy", "concise", "His remark was _______."],
    ["pliant", "flexible", "The wood is _______."],
    ["sanctimonious", "morally superior", "Stop being _______."],
    ["sound", "reasonable", "His advice is _______."],
    ["tarnish", "damage", "The scandal will _______ his reputation."],
    ["tepid", "lukewarm", "The applause was _______."],
    ["upbraid", "scold", "She began to _______ him."],
    ["vexation", "irritation", "He hid his _______."]
  ],
  "Group 18": [
    ["abet", "assist", "Do not _______ the criminal."],
    ["accessible", "understandable", "The book is _______."],
    ["acquisitive", "eager to acquire", "We live in an _______ society."],
    ["amalgamate", "merge", "The companies will _______."],
    ["attenuate", "weaken", "The signal will _______."],
    ["augment", "increase", "He wants to _______ his income."],
    ["aversion", "dislike", "I have an _______ to snakes."],
    ["blithe", "indifferent", "He showed a _______ disregard."],
    ["contempt", "disdain", "He looked at me with _______."],
    ["dawdle", "move slowly", "Do not _______."],
    ["deflect", "change direction", "He tried to _______ the blame."],
    ["discount", "disregard", "Do not _______ his opinion."],
    ["dissident", "opposing authority", "The _______ was jailed."],
    ["efficacious", "effective", "The treatment is _______."],
    ["equitable", "fair", "The deal was _______."],
    ["erratic", "unpredictable", "His behavior is _______."],
    ["industrious", "hard-working", "She is an _______ student."],
    ["inform", "give character", "His beliefs _______ his actions."],
    ["irksome", "annoying", "The task was _______."],
    ["manacle", "restrain", "The rules _______ us."],
    ["modest", "unassuming", "He is _______ about his success."],
    ["noxious", "harmful", "The fumes are _______."],
    ["pernicious", "deadly", "The influence is _______."],
    ["predicament", "awkward situation", "He is in a _______."],
    ["proficient", "skilled", "She is _______ in French."],
    ["prolix", "wordy", "The speech was _______."],
    ["scorn", "disapproval", "He poured _______ on the idea."],
    ["subordinate", "lower rank", "He is _______ to me."],
    ["unseemly", "improper", "His behavior was _______."],
    ["veritable", "genuine", "It was a _______ feast."]
  ],
  "Group 19": [
    ["acolyte", "assistant", "He is an _______ of the professor."],
    ["anoint", "designate", "They will _______ a successor."],
    ["base", "morally wrong", "His motives were _______."],
    ["coercion", "force", "He confessed under _______."],
    ["coin", "invent", "He was the first to _______ the term."],
    ["cunning", "deceitful", "The fox is _______."],
    ["discomfit", "embarrass", "The question seemed to _______ him."],
    ["dissent", "disagreement", "There was _______ in the ranks."],
    ["distill", "extract", "We must _______ the main points."],
    ["dubious", "suspicious", "The claim is _______."],
    ["ebullient", "cheerful", "She was _______."],
    ["facetious", "inappropriate humor", "He was being _______."],
    ["fallible", "capable of error", "Everyone is _______."],
    ["florid", "complicated", "His prose is _______."],
    ["gawky", "awkward", "The teenager was _______."],
    ["inveigle", "persuade", "She tried to _______ an invitation."],
    ["jettison", "discard", "We must _______ the cargo."],
    ["mendacity", "dishonesty", "He is known for his _______."],
    ["munificent", "generous", "It was a _______ gift."],
    ["naive", "inexperienced", "He is _______."],
    ["noble", "moral", "It was a _______ gesture."],
    ["parochial", "narrow-minded", "His view is _______."],
    ["pedestrian", "ordinary", "The results were _______."],
    ["prevaricate", "evade truth", "Do not _______."],
    ["prime", "prepare", "We must _______ the pump."],
    ["radical", "extreme", "The change was _______."],
    ["recrudescent", "reviving", "The disease is _______."],
    ["temporal", "relating to time", "These are _______ matters."],
    ["transitory", "temporary", "Life is _______."],
    ["viable", "feasible", "The plan is _______."]
  ],
  "Group 20": [
    ["abreast", "informed", "Keep _______ of the news."],
    ["confound", "perplex", "The riddle will _______ you."],
    ["digression", "aside", "Pardon the _______."],
    ["discrepancy", "difference", "There is a _______ in the accounts."],
    ["duplicitous", "deceptive", "He is _______."],
    ["expedient", "convenient", "It was politically _______."],
    ["fabricate", "invent", "Do not _______ a story."],
    ["glum", "sad", "He looked _______."],
    ["harbinger", "omen", "The bird is a _______ of spring."],
    ["intrinsic", "essential", "It has _______ value."],
    ["largesse", "generosity", "He is known for his _______."],
    ["libertine", "immoral person", "He lived like a _______."],
    ["malfeasance", "wrongdoing", "He was fired for _______."],
    ["manifest", "obvious", "His anger was _______."],
    ["minute", "very small", "The details are _______."],
    ["modish", "fashionable", "She wears _______ clothes."],
    ["nascent", "emerging", "The industry is _______."],
    ["perennial", "lasting", "It is a _______ problem."],
    ["pious", "devout", "He is a _______ man."],
    ["providential", "fortunate", "The timing was _______."],
    ["prowess", "skill", "He showed his athletic _______."],
    ["schism", "split", "There was a _______ in the party."],
    ["slander", "speak ill of", "Do not _______ him."],
    ["stalwart", "determined", "He is a _______ supporter."],
    ["supplicate", "beg", "I _______ you to help."],
    ["terse", "brief", "His reply was _______."],
    ["tirade", "rant", "He went on a _______."],
    ["universal", "general", "The appeal is _______."],
    ["vanquish", "defeat", "He vowed to _______ his enemies."],
    ["woeful", "very sad", "It was a _______ tale."]
  ],
  "Group 21": [
    ["abject", "miserable", "They live in _______ poverty."],
    ["amicable", "friendly", "The divorce was _______."],
    ["animosity", "hostility", "There is no _______."],
    ["aver", "assert", "I _______ that it is true."],
    ["barrage", "bombardment", "He faced a _______ of questions."],
    ["cathartic", "releasing tension", "Crying can be _______."],
    ["decipher", "decode", "I cannot _______ his handwriting."],
    ["delusion", "false belief", "He suffers from a _______."],
    ["dispense", "distribute", "Please _______ the medication."],
    ["eloquent", "persuasive", "The speech was _______."],
    ["enthrall", "captivate", "The magic show will _______ you."],
    ["eradicate", "destroy", "We must _______ the virus."],
    ["fledgling", "inexperienced", "It is a _______ company."],
    ["fortitude", "courage", "He showed great _______."],
    ["fortuitous", "lucky", "The meeting was _______."],
    ["goad", "provoke", "Do not _______ him."],
    ["imminent", "about to happen", "The danger is _______."],
    ["incontrovertible", "undeniable", "The proof is _______."],
    ["itinerant", "traveling", "He is an _______ worker."],
    ["magnanimous", "generous", "He was _______ in victory."],
    ["meritorious", "deserving reward", "His conduct was _______."],
    ["mutiny", "rebellion", "There was a _______ on the ship."],
    ["paradoxical", "contradictory", "The result was _______."],
    ["perseverance", "persistence", "Success requires _______."],
    ["render", "make", "It will _______ him speechless."],
    ["repertoire", "collection of skills", "He has a wide _______."],
    ["resilient", "able to recover", "Children are _______."],
    ["resolute", "determined", "He remained _______."],
    ["supple", "flexible", "Leather is _______."],
    ["valor", "bravery", "He received a medal for _______."]
  ],
  "Group 22": [
    ["arresting", "striking", "She has an _______ beauty."],
    ["chastise", "criticize", "Do not _______ him."],
    ["cumbersome", "heavy", "The box is _______."],
    ["economy", "frugality", "Practice _______ of words."],
    ["elementary", "basic", "It is _______."],
    ["embellish", "decorate", "Do not _______ the truth."],
    ["euphoric", "very happy", "He felt _______."],
    ["exonerate", "clear from blame", "The evidence will _______ him."],
    ["extrapolate", "predict", "We can _______ the trend."],
    ["falter", "hesitate", "Do not _______."],
    ["fervent", "enthusiastic", "He is a _______ supporter."],
    ["foment", "incite", "They tried to _______ rebellion."],
    ["gaffe", "blunder", "It was a social _______."],
    ["heterodox", "unorthodox", "His views are _______."],
    ["histrionic", "dramatic", "Stop the _______ behavior."],
    ["implicit", "implied", "The agreement was _______."],
    ["inviolate", "unharmed", "The shrine remained _______."],
    ["liability", "risk", "He is a _______."],
    ["obstinate", "stubborn", "He is _______."],
    ["painstaking", "careful", "It was _______ work."],
    ["phlegmatic", "calm", "He is _______."],
    ["prodigious", "huge", "He has a _______ appetite."],
    ["propensity", "tendency", "He has a _______ for lying."],
    ["qualm", "doubt", "I have no _______s."],
    ["renege", "break promise", "Do not _______ on the deal."],
    ["stint", "limit", "Do not _______ on quality."],
    ["temper", "moderate", "You must _______ justice with mercy."],
    ["tentative", "uncertain", "The plan is _______."],
    ["unprecedented", "never seen before", "The event was _______."],
    ["vivacious", "lively", "She is _______."]
  ],
  "Group 23": [
    ["allusive", "indirect reference", "His speech was _______."],
    ["astute", "shrewd", "He is an _______ businessman."],
    ["commence", "begin", "The ceremony will _______."],
    ["convalescent", "recovering", "He is _______."],
    ["curb", "restrain", "We must _______ spending."],
    ["decry", "condemn", "I _______ the violence."],
    ["duress", "force", "He signed under _______."],
    ["evoke", "bring to mind", "The song will _______ memories."],
    ["fawn", "flatter", "Do not _______ over him."],
    ["fret", "worry", "Do not _______."],
    ["glib", "insincere", "His answer was _______."],
    ["headstrong", "stubborn", "She is _______."],
    ["intermittent", "irregular", "The rain was _______."],
    ["ire", "anger", "He drew my _______."],
    ["languid", "slow", "His movements were _______."],
    ["lull", "calm", "There was a _______ in the storm."],
    ["mettlesome", "spirited", "The horse is _______."],
    ["mollify", "calm", "He tried to _______ her."],
    ["neutralize", "counteract", "We must _______ the threat."],
    ["nonplussed", "confused", "He was _______."],
    ["precipitous", "steep", "The drop is _______."],
    ["pretentious", "showy", "He is _______."],
    ["profound", "deep", "The thought is _______."],
    ["propagate", "spread", "Do not _______ rumors."],
    ["recourse", "option", "We have no other _______."],
    ["refute", "disprove", "I will _______ the claim."],
    ["regress", "go back", "Do not _______."],
    ["repercussion", "consequence", "There will be _______s."],
    ["replenish", "refill", "We must _______ the stock."],
    ["vigilant", "watchful", "Be _______."]
  ],
  "Group 24": [
    ["assail", "attack", "They will _______ the castle."],
    ["benevolent", "kind", "He is a _______ ruler."],
    ["berate", "scold", "Do not _______ him."],
    ["buoyant", "cheerful", "He was in a _______ mood."],
    ["buttress", "support", "We must _______ the wall."],
    ["condone", "excuse", "I cannot _______ this behavior."],
    ["contravene", "violate", "Do not _______ the law."],
    ["denounce", "condemn", "He will _______ the violence."],
    ["despotic", "tyrannical", "The ruler was _______."],
    ["deviate", "stray", "Do not _______ from the path."],
    ["disinterested", "unbiased", "A judge must be _______."],
    ["escalate", "increase", "The conflict will _______."],
    ["exorcize", "drive out", "They tried to _______ the demon."],
    ["finicky", "fussy", "The cat is _______."],
    ["foil", "prevent", "We will _______ the plan."],
    ["intertwined", "linked", "Their fates are _______."],
    ["inundate", "flood", "They will _______ us with emails."],
    ["ironclad", "strong", "The agreement is _______."],
    ["jeopardize", "endanger", "Do not _______ the mission."],
    ["mercurial", "fickle", "His mood is _______."],
    ["oblivious", "unaware", "He was _______ to the danger."],
    ["perpetrate", "commit", "Who did _______ the crime?"],
    ["plaintive", "sad", "It was a _______ cry."],
    ["poignant", "moving", "The movie was _______."],
    ["quiescent", "inactive", "The volcano is _______."],
    ["reiterate", "repeat", "I will _______ my point."],
    ["subside", "decrease", "The storm will _______."],
    ["subsume", "include", "The large company will _______ the small one."],
    ["surmount", "overcome", "We can _______ the obstacle."],
    ["tangential", "irrelevant", "The point is _______."]
  ],
  "Group 25": [
    ["adept", "skilled", "He is _______ at fixing cars."],
    ["adverse", "unfavorable", "The conditions were _______."],
    ["appropriate", "take forcefully", "Do not _______ my ideas."],
    ["archetype", "typical example", "He is the _______ of a hero."],
    ["articulate", "speak clearly", "She is very _______."],
    ["auspicious", "favorable", "It was an _______ start."],
    ["bereft", "lacking", "He was _______ of ideas."],
    ["captious", "fault-finding", "The critic was _______."],
    ["conclusive", "decisive", "The proof is _______."],
    ["conspire", "plot", "They will _______ against him."],
    ["delineate", "outline", "Please _______ the plan."],
    ["disentangle", "free", "I cannot _______ the knot."],
    ["exhort", "urge", "He tried to _______ them to win."],
    ["frailty", "weakness", "Human _______ is common."],
    ["grievance", "complaint", "File a _______."],
    ["harangue", "rant", "Stop the _______."],
    ["ploy", "trick", "It was a clever _______."],
    ["poise", "balance", "She has great _______."],
    ["pomposity", "self-importance", "His _______ is annoying."],
    ["proxy", "substitute", "Vote by _______."],
    ["relent", "give in", "He will not _______."],
    ["rhetoric", "persuasion", "It is just empty _______."],
    ["rigor", "strictness", "The academic _______ is high."],
    ["sparse", "meager", "The crowd was _______."],
    ["steadfast", "loyal", "He remained _______."],
    ["suspect", "doubtful", "The claim is _______."],
    ["tedious", "boring", "The work is _______."],
    ["vitality", "energy", "He has great _______."],
    ["whimsical", "playful", "The design is _______."],
    ["yield", "produce", "The farm will _______ crops."]
  ],
  "Group 26": [
    ["apprehension", "fear", "He felt _______."],
    ["ardent", "passionate", "He is an _______ fan."],
    ["axiomatic", "self-evident", "It is _______."],
    ["cease", "stop", "_______ fire!"],
    ["conducive", "helpful", "Silence is _______ to study."],
    ["corporeal", "physical", "It has a _______ form."],
    ["doctrinaire", "rigid", "He is _______."],
    ["eclectic", "diverse", "His taste is _______."],
    ["equanimity", "calmness", "He accepted it with _______."],
    ["exorbitant", "excessive", "The price is _______."],
    ["fickle", "changeable", "Fate is _______."],
    ["figurative", "symbolic", "It is _______ language."],
    ["flustered", "confused", "He was _______."],
    ["gullible", "easily tricked", "He is _______."],
    ["idiosyncratic", "unique", "His style is _______."],
    ["incidental", "minor", "The cost is _______."],
    ["ingrained", "deep-rooted", "The habit is _______."],
    ["insolent", "rude", "He was _______."],
    ["lampoon", "mock", "They will _______ the politician."],
    ["lavish", "extravagant", "The gift was _______."],
    ["lugubrious", "sad", "He looked _______."],
    ["macabre", "grim", "The story is _______."],
    ["morose", "gloomy", "He is _______."],
    ["officious", "bossy", "The waiter was _______."],
    ["ramification", "consequence", "Consider the _______s."],
    ["serene", "calm", "The lake is _______."],
    ["supplant", "replace", "It will _______ the old method."],
    ["tacit", "implied", "We have a _______ agreement."],
    ["transcend", "go beyond", "We must _______ limits."],
    ["treatise", "written work", "He wrote a _______."]
  ],
  "Group 27": [
    ["antagonize", "provoke", "Do not _______ him."],
    ["barren", "unproductive", "The land is _______."],
    ["bombastic", "pompous", "His speech was _______."],
    ["cajole", "persuade", "She tried to _______ him."],
    ["chary", "cautious", "Be _______ of strangers."],
    ["curmudgeon", "crank", "He is a _______."],
    ["dirge", "mournful song", "They played a _______."],
    ["estimable", "admirable", "He is an _______ man."],
    ["euphemism", "polite term", "It is a _______."],
    ["excoriate", "criticize", "They will _______ him."],
    ["exigent", "urgent", "The situation is _______."],
    ["haughty", "arrogant", "She gave a _______ look."],
    ["heady", "intoxicating", "It was a _______ experience."],
    ["imperturbable", "calm", "He is _______."],
    ["implacable", "unforgiving", "He is an _______ enemy."],
    ["lambaste", "scold", "They will _______ the decision."],
    ["miscreant", "wrongdoer", "Catch the _______."],
    ["peccadillo", "minor sin", "It is a mere _______."],
    ["philistine", "uncultured", "He is a _______."],
    ["relegate", "demote", "They will _______ him."],
    ["repugnant", "offensive", "The idea is _______."],
    ["sentimental", "emotional", "He is _______."],
    ["squander", "waste", "Do not _______ money."],
    ["swindle", "cheat", "He tried to _______ me."],
    ["tangible", "real", "We need _______ proof."],
    ["turpitude", "wickedness", "Moral _______ is bad."],
    ["unalloyed", "pure", "It was _______ joy."],
    ["undercut", "undermine", "Do not _______ the price."],
    ["wheedle", "flatter", "He tried to _______ his way in."],
    ["xenophobic", "fear of foreigners", "The policy is _______."]
  ],
  "Group 28": [
    ["abeyance", "suspension", "Held in _______."],
    ["abstract", "theoretical", "It is an _______ concept."],
    ["affront", "insult", "It was an _______."],
    ["agitate", "disturb", "Do not _______ the water."],
    ["august", "noble", "He is an _______ figure."],
    ["burnish", "polish", "_______ the image."],
    ["coy", "shy", "She was acting _______."],
    ["deprecate", "belittle", "Do not _______ yourself."],
    ["disdain", "contempt", "He showed _______."],
    ["disperse", "scatter", "The crowd will _______."],
    ["distend", "swell", "The stomach will _______."],
    ["endemic", "local", "The disease is _______."],
    ["enmity", "hostility", "There is _______ between them."],
    ["gauche", "awkward", "It was _______."],
    ["hysterical", "emotional", "She became _______."],
    ["impudent", "rude", "He was _______."],
    ["inchoate", "undeveloped", "The idea is _______."],
    ["penchant", "liking", "He has a _______ for sweets."],
    ["quandary", "dilemma", "I am in a _______."],
    ["quarantine", "isolation", "Put in _______."],
    ["quash", "suppress", "_______ the rumor."],
    ["quibble", "argue trivials", "Do not _______."],
    ["ravage", "destroy", "The storm will _______ the town."],
    ["recant", "withdraw", "He refused to _______."],
    ["redoubtable", "formidable", "He is a _______ opponent."],
    ["retiring", "shy", "He is _______."],
    ["shrill", "high-pitched", "A _______ voice."],
    ["sophistry", "false argument", "It is pure _______."],
    ["substantiate", "verify", "_______ the claim."],
    ["wily", "cunning", "The coyote is _______."]
  ],
  "Group 29": [
    ["abscond", "escape", "He tried to _______ with the money."],
    ["apogee", "highest point", "The _______ of his career."],
    ["aspersion", "slander", "Cast an _______."],
    ["bawdy", "indecent", "A _______ joke."],
    ["chagrin", "embarrassment", "To his _______, he failed."],
    ["collude", "conspire", "They will _______."],
    ["commiserate", "sympathize", "Let's _______ together."],
    ["conflagration", "fire", "A massive _______."],
    ["contretemps", "mishap", "A minor _______."],
    ["conviction", "belief", "He spoke with _______."],
    ["croon", "sing softly", "He began to _______."],
    ["depose", "remove", "_______ the king."],
    ["detente", "easing tension", "A period of _______."],
    ["dowdy", "unfashionable", "She looked _______."],
    ["echelon", "level", "The upper _______."],
    ["ennui", "boredom", "She felt _______."],
    ["expatiate", "elaborate", "_______ on the topic."],
    ["fraught", "filled with", "It was _______ with danger."],
    ["fulcrum", "pivot point", "The _______ of the lever."],
    ["imbroglio", "messy situation", "A political _______."],
    ["jocund", "cheerful", "He was _______."],
    ["languish", "weaken", "_______ in prison."],
    ["nadir", "lowest point", "The _______ of his life."],
    ["nimble", "agile", "He is _______."],
    ["ominous", "threatening", "An _______ sign."],
    ["outlandish", "bizarre", "An _______ costume."],
    ["propitious", "favorable", "A _______ time."],
    ["prurient", "lustful", "_______ interest."],
    ["sadistic", "cruel", "He is _______."],
    ["zenith", "peak", "The sun is at its _______."]
  ],
  "Group 30": [
    ["aberrant", "abnormal", "_______ behavior."],
    ["abide", "tolerate", "I cannot _______ it."],
    ["bravado", "false boldness", "It was just _______."],
    ["callow", "immature", "A _______ youth."],
    ["capitulate", "surrender", "They will _______."],
    ["cogitate", "think", "Let me _______."],
    ["deportment", "behavior", "Good _______."],
    ["extemporize", "improvise", "He had to _______."],
    ["factious", "divisive", "A _______ group."],
    ["fallow", "inactive", "Lying _______."],
    ["feint", "fake move", "A clever _______."],
    ["flagrant", "blatant", "A _______ foul."],
    ["gratuitous", "unnecessary", "_______ violence."],
    ["grovel", "beg", "Do not _______."],
    ["indecorous", "improper", "_______ behavior."],
    ["intrigue", "interest", "It will _______ you."],
    ["nominal", "insignificant", "A _______ fee."],
    ["obdurate", "stubborn", "He is _______."],
    ["obstreperous", "unruly", "The child was _______."],
    ["odious", "hateful", "An _______ man."],
    ["plucky", "brave", "A _______ hero."],
    ["precocious", "talented early", "A _______ child."],
    ["remuneration", "payment", "Fair _______."],
    ["slovenly", "messy", "He is _______."],
    ["soliloquy", "speech alone", "Hamlet's _______."],
    ["spurn", "reject", "She will _______ him."],
    ["stolid", "unemotional", "He remained _______."],
    ["temerity", "audacity", "He had the _______."],
    ["tenuous", "weak", "A _______ link."],
    ["verve", "energy", "Full of _______."]
  ],
  "Group 31": [
    ["abrogate", "cancel", "_______ the treaty."],
    ["aghast", "shocked", "He was _______."],
    ["apprise", "inform", "_______ me of the situation."],
    ["beguile", "charm", "She will _______ you."],
    ["boon", "benefit", "It is a _______."],
    ["callous", "unfeeling", "He is _______."],
    ["coddle", "pamper", "Do not _______ him."],
    ["crescendo", "peak volume", "Reached a _______."],
    ["extenuating", "justifying", "_______ circumstances."],
    ["frenetic", "wild", "_______ pace."],
    ["fringe", "edge", "The lunatic _______."],
    ["hapless", "unlucky", "The _______ victim."],
    ["immaculate", "clean", "It is _______."],
    ["obfuscate", "confuse", "Do not _______."],
    ["ossify", "harden", "Habits _______."],
    ["pastiche", "imitation", "A bad _______."],
    ["perspicacious", "keen", "He is _______."],
    ["ponderous", "heavy", "_______ movement."],
    ["recluse", "hermit", "He is a _______."],
    ["retaliate", "revenge", "They will _______."],
    ["rhapsody", "ecstasy", "Bohemian _______."],
    ["serendipitous", "lucky chance", "It was _______."],
    ["shirk", "avoid duty", "Do not _______."],
    ["sinecure", "easy job", "It is a _______."],
    ["sinuous", "winding", "_______ river."],
    ["sordid", "dirty", "A _______ affair."],
    ["stanch", "stop flow", "_______ the bleeding."],
    ["surfeit", "excess", "A _______ of food."],
    ["ulterior", "hidden", "_______ motive."],
    ["voluble", "talkative", "He is _______."]
  ],
  "Group 32": [
    ["abstruse", "difficult to understand", "The theory is _______."],
    ["auxiliary", "supporting", "_______ power."],
    ["caricature", "exaggeration", "A funny _______."],
    ["depravity", "moral corruption", "Total _______."],
    ["dilettante", "amateur", "He is a _______."],
    ["effrontery", "boldness", "He had the _______."],
    ["encroach", "intrude", "Do not _______."],
    ["endow", "gift", "_______ with talent."],
    ["entreat", "beg", "I _______ you."],
    ["gregarious", "sociable", "He is _______."],
    ["indictment", "accusation", "A scathing _______."],
    ["indignant", "angry", "He was _______."],
    ["ineluctable", "inevitable", "_______ fate."],
    ["inquisitive", "curious", "She is _______."],
    ["latitude", "freedom", "Give him _______."],
    ["levity", "humor", "Treat with _______."],
    ["malevolent", "evil", "_______ spirit."],
    ["mediate", "intervene", "_______ the dispute."],
    ["occlude", "block", "_______ the view."],
    ["pacify", "calm", "_______ the baby."],
    ["paragon", "model", "A _______ of virtue."],
    ["patronize", "condescend", "Do not _______ me."],
    ["penurious", "stingy", "He is _______."],
    ["piquant", "spicy/interesting", "A _______ sauce."],
    ["rampant", "unrestrained", "Disease is _______."],
    ["remote", "distant", "A _______ island."],
    ["reprobate", "scoundrel", "He is a _______."],
    ["turbid", "cloudy", "_______ water."],
    ["turgid", "swollen", "_______ prose."],
    ["vacuous", "empty", "A _______ stare."]
  ]
};

// TRANSFORM HELPER: Converts compact arrays back to objects for the app logic
const transformGreData = (data) => {
  const transformed = {};
  Object.keys(data).forEach(groupKey => {
    transformed[groupKey] = data[groupKey].map(([word, definition, sentence]) => ({
      word, definition, sentence
    }));
  });
  return transformed;
};

const App = () => {
  // Use the transformed data in the app
  const greData = useMemo(() => transformGreData(rawGreData), []);
  
  const [selectedGroup, setSelectedGroup] = useState("Group 1");
  const [mode, setMode] = useState('menu'); // 'menu', 'study', 'quiz', 'result'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [userAnswer, setUserAnswer] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);

  // Create a definition lookup map for fast access
  const definitionMap = useMemo(() => {
    const map = {};
    Object.values(rawGreData).flat().forEach(([word, def]) => {
      map[word] = def;
    });
    return map;
  }, []);

  // Safety memo for group data
  const groupData = useMemo(() => greData[selectedGroup] || [], [greData, selectedGroup]);

  const handleGroupChange = (group) => {
    setSelectedGroup(group);
    setMode('menu');
    setCurrentIdx(0);
    setQuizQuestions([]);
  };

  const startQuiz = () => {
    if (groupData.length === 0) return;

    // Get all words for distractors
    const allWords = Object.values(greData).flat();

    const questions = [...groupData]
      .sort(() => Math.random() - 0.5)
      .map(item => {
        const distractors = allWords
          .filter(v => v.word !== item.word)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(v => v.word);
        
        return {
          ...item,
          options: [item.word, ...distractors].sort(() => Math.random() - 0.5)
        };
      });

    setQuizQuestions(questions);
    setCurrentIdx(0);
    setScore(0);
    setMode('quiz');
    setShowFeedback(false);
    setUserAnswer(null);
  };

  const handleAnswer = (option) => {
    if (showFeedback) return;
    setUserAnswer(option);
    setShowFeedback(true);
    if (option === quizQuestions[currentIdx]?.word) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx(currentIdx + 1);
      setShowFeedback(false);
      setUserAnswer(null);
    } else {
      setMode('result');
    }
  };

  const renderSentence = (item) => {
    if (!item || !item.sentence) return "No sentence available.";
    return item.sentence.split('_______').map((part, i, arr) => (
      <React.Fragment key={i}>
        {part}
        {i < arr.length - 1 && (
          <span className="mx-1 border-b-2 border-indigo-400 px-3 md:px-6 text-indigo-600 font-black bg-indigo-50/50 rounded-t-lg">
            ?
          </span>
        )}
      </React.Fragment>
    ));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3 md:p-8 font-sans text-slate-900">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <header className="mb-6 flex justify-between items-center flex-wrap gap-4 bg-white p-4 md:p-6 rounded-[2rem] shadow-sm border border-slate-100">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-indigo-700 tracking-tight">GregMat Master</h1>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Vocabulary Context Lab</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200">
            <List size={18} className="text-indigo-500" />
            <select 
              value={selectedGroup}
              onChange={(e) => handleGroupChange(e.target.value)}
              className="bg-transparent font-black text-slate-700 focus:outline-none cursor-pointer text-sm"
            >
              {Object.keys(greData).map(group => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
        </header>

        {/* Menu Mode */}
        {mode === 'menu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button 
              onClick={() => setMode('study')}
              className="p-8 bg-white border-2 border-slate-200 rounded-[2.5rem] hover:border-indigo-500 hover:shadow-2xl transition-all group text-left"
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
                <BookOpen className="text-indigo-600" size={28} />
              </div>
              <h2 className="text-2xl font-black mb-2">Study Cards</h2>
              <p className="text-slate-500 leading-relaxed">Preview definitions for {selectedGroup}.</p>
            </button>
            <button 
              onClick={startQuiz}
              className="p-8 bg-indigo-600 text-white border-2 border-indigo-600 rounded-[2.5rem] hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-200 transition-all text-left"
            >
              <div className="w-14 h-14 bg-indigo-500/30 rounded-2xl flex items-center justify-center mb-6">
                <Brain size={28} />
              </div>
              <h2 className="text-2xl font-black mb-2">Quiz Mode</h2>
              <p className="text-indigo-100 leading-relaxed">Sentence completion for {selectedGroup}.</p>
            </button>
          </div>
        )}

        {/* Study Mode */}
        {mode === 'study' && groupData[currentIdx] && (
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 p-8 md:p-12 animate-in slide-in-from-right-8 duration-300">
            <div className="flex justify-between items-center mb-10">
              <button onClick={() => setMode('menu')} className="text-slate-400 hover:text-indigo-600 flex items-center gap-2 font-black transition-colors uppercase text-xs tracking-widest">
                <ChevronLeft size={18} /> Exit
              </button>
              <div className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                Word {currentIdx + 1} of {groupData.length}
              </div>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">{groupData[currentIdx].word}</h2>
              <div className="inline-block p-4 px-8 bg-slate-50 rounded-3xl border border-slate-100 mb-8">
                <p className="text-lg md:text-xl text-slate-600 font-bold leading-snug">"{groupData[currentIdx].definition}"</p>
              </div>
              <div className="max-w-md mx-auto">
                <p className="text-base md:text-lg text-slate-400 leading-relaxed italic">
                  {renderSentence(groupData[currentIdx])}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(c => c - 1)}
                className="flex-1 py-5 bg-slate-100 rounded-2xl font-black text-slate-500 disabled:opacity-30 hover:bg-slate-200 transition-all"
              >
                Prev
              </button>
              <button 
                onClick={() => currentIdx + 1 < groupData.length ? setCurrentIdx(c => c + 1) : setMode('menu')}
                className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
              >
                {currentIdx + 1 === groupData.length ? "Done" : "Next Word"}
              </button>
            </div>
          </div>
        )}

        {/* Quiz Mode */}
        {mode === 'quiz' && quizQuestions[currentIdx] && (
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="h-2 bg-slate-100">
              <div 
                className="h-full bg-indigo-500 transition-all duration-700 ease-out" 
                style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <button onClick={() => setMode('menu')} className="text-slate-400 hover:text-red-500 transition-colors" title="Exit Quiz">
                    <LogOut size={24} />
                  </button>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 font-black">
                      {currentIdx + 1}
                    </div>
                    <span className="font-bold text-slate-400">/ {quizQuestions.length}</span>
                  </div>
                </div>
                <div className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-xs font-black border border-green-100">
                  SCORE: {score}
                </div>
              </div>

              <div className="mb-10 text-center">
                <div className="text-xl md:text-2xl font-bold leading-relaxed text-slate-800">
                  {renderSentence(quizQuestions[currentIdx])}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quizQuestions[currentIdx].options.map((option, i) => {
                  let styles = "p-5 rounded-3xl border-2 text-left font-black transition-all flex justify-between items-center text-base md:text-lg ";
                  if (!showFeedback) {
                    styles += "border-slate-100 bg-white hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-xl hover:-translate-y-1";
                  } else {
                    if (option === quizQuestions[currentIdx].word) {
                      styles += "border-green-500 bg-green-50 text-green-700 shadow-sm";
                    } else if (option === userAnswer) {
                      styles += "border-red-500 bg-red-50 text-red-700 shadow-sm";
                    } else {
                      styles += "border-slate-100 opacity-40 bg-slate-50";
                    }
                  }

                  return (
                    <button 
                      key={i} 
                      disabled={showFeedback}
                      onClick={() => handleAnswer(option)}
                      className={styles + (showFeedback ? " flex-col items-start gap-1" : "")}
                    >
                      <div className="flex w-full justify-between items-center">
                         <span>{option}</span>
                         {showFeedback && option === quizQuestions[currentIdx].word && <CheckCircle className="text-green-500" size={24} />}
                         {showFeedback && option === userAnswer && option !== quizQuestions[currentIdx].word && <XCircle className="text-red-500" size={24} />}
                      </div>
                      
                      {/* Show definitions for ALL options in small text when feedback is active */}
                      {showFeedback && (
                        <span className="text-xs font-normal opacity-80 text-left w-full mt-1 border-t border-current/20 pt-1">
                          {definitionMap[option] || "Definition not found"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className="mt-10 animate-in slide-in-from-bottom-12 duration-500">
                  
                  {/* If Wrong Answer, show what they selected and its definition */}
                  {userAnswer !== quizQuestions[currentIdx].word && (
                    <div className="p-6 rounded-[2rem] mb-4 border-2 flex items-start gap-4 bg-red-50 border-red-200 text-red-800">
                      <div className="bg-white p-2 rounded-xl shadow-sm shrink-0">
                        <XCircle size={20} className="text-red-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest block mb-1 opacity-60">You Selected: {userAnswer}</span>
                        <p className="text-lg font-bold leading-tight">{definitionMap[userAnswer] || "Definition not found"}</p>
                      </div>
                    </div>
                  )}

                  {/* Always show correct answer */}
                  <div className="p-6 rounded-[2rem] mb-6 border-2 flex items-start gap-4 bg-green-50 border-green-200 text-green-800">
                    <div className="bg-white p-2 rounded-xl shadow-sm shrink-0">
                      <CheckCircle size={20} className="text-green-500" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest block mb-1 opacity-60">Correct Answer: {quizQuestions[currentIdx].word}</span>
                      <p className="text-lg font-bold leading-tight">{quizQuestions[currentIdx].definition}</p>
                    </div>
                  </div>

                  <button 
                    onClick={nextQuestion}
                    className="w-full py-6 bg-slate-900 text-white rounded-3xl font-black text-xl hover:bg-black transition-all shadow-xl active:scale-[0.98]"
                  >
                    {currentIdx + 1 === quizQuestions.length ? "Finish Session" : "Continue"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Results Mode */}
        {mode === 'result' && (
          <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-12 text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-yellow-100 rounded-[2rem] flex items-center justify-center mx-auto mb-8 rotate-12 shadow-xl border-4 border-white">
              <Trophy className="text-yellow-500 w-12 h-12 -rotate-12" />
            </div>
            <h2 className="text-5xl font-black text-slate-900 mb-2 tracking-tight">Group Clear!</h2>
            <p className="text-slate-400 text-lg font-bold mb-10 uppercase tracking-widest">Revision complete for {selectedGroup}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-indigo-50 rounded-[2rem] p-8 border border-indigo-100 shadow-sm">
                <div className="text-5xl font-black text-indigo-700 mb-1">
                  {Math.round((score / (quizQuestions.length || 1)) * 100)}%
                </div>
                <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Accuracy</div>
              </div>
              <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                <div className="text-5xl font-black text-slate-700 mb-1">
                  {score}
                </div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Correct</div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={startQuiz}
                className="py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
              >
                <RotateCcw size={20} /> Retake Quiz
              </button>
              <button 
                onClick={() => setMode('menu')}
                className="py-5 bg-slate-100 text-slate-600 rounded-2xl font-black text-lg hover:bg-slate-200 transition-all"
              >
                Select Another Group
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;