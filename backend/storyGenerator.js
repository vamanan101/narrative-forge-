const { v4: uuidv4 } = require('uuid');

/**
 * NarrativeForge Story Generator Engine (Enhanced)
 * Generates compelling brand stories using narrative architecture principles
 * with expanded vocabulary and more industry contexts for greater variety
 */
class StoryGenerator {
    constructor() {
        // Expanded tone styles with 3x more vocabulary
        this.toneStyles = {
            professional: {
                adjectives: [
                    'innovative', 'strategic', 'transformative', 'impactful', 'forward-thinking',
                    'dynamic', 'sophisticated', 'comprehensive', 'scalable', 'sustainable',
                    'cutting-edge', 'data-driven', 'results-oriented', 'industry-leading', 'enterprise-grade'
                ],
                verbs: [
                    'deliver', 'achieve', 'transform', 'empower', 'drive',
                    'accelerate', 'optimize', 'streamline', 'implement', 'execute',
                    'leverage', 'integrate', 'scale', 'enhance', 'maximize'
                ],
                connectors: [
                    'Furthermore', 'Additionally', 'Moreover', 'Consequently', 'As a result',
                    'Building on this', 'In addition', 'What\'s more', 'Importantly', 'Significantly',
                    'This enables', 'This allows', 'Through this approach', 'By doing so', 'With this foundation'
                ],
                openings: [
                    'In today\'s competitive landscape',
                    'As markets continue to evolve',
                    'With increasing demands for excellence',
                    'In an era of digital transformation',
                    'As organizations seek greater value'
                ]
            },
            casual: {
                adjectives: [
                    'amazing', 'incredible', 'awesome', 'game-changing', 'exciting',
                    'cool', 'fresh', 'bold', 'fun', 'friendly',
                    'simple', 'smart', 'real', 'honest', 'genuine'
                ],
                verbs: [
                    'create', 'build', 'make', 'help', 'bring',
                    'share', 'connect', 'grow', 'learn', 'discover',
                    'spark', 'fuel', 'boost', 'unlock', 'level up'
                ],
                connectors: [
                    'Plus', 'And', 'Also', 'So', 'That\'s why',
                    'Here\'s the thing', 'Best part?', 'Oh, and', 'But wait', 'Get this',
                    'The cool part is', 'What we love is', 'Even better', 'Here\'s what happened', 'Long story short'
                ],
                openings: [
                    'Let\'s be real',
                    'Here\'s the deal',
                    'You know what\'s frustrating?',
                    'Ever wonder why',
                    'We get it'
                ]
            },
            inspirational: {
                adjectives: [
                    'visionary', 'revolutionary', 'groundbreaking', 'pioneering', 'bold',
                    'extraordinary', 'limitless', 'unstoppable', 'fearless', 'transformational',
                    'paradigm-shifting', 'world-changing', 'boundary-breaking', 'awe-inspiring', 'magnificent'
                ],
                verbs: [
                    'ignite', 'inspire', 'revolutionize', 'elevate', 'champion',
                    'reimagine', 'transcend', 'unleash', 'awaken', 'illuminate',
                    'catalyze', 'galvanize', 'propel', 'embolden', 'uplift'
                ],
                connectors: [
                    'Imagine', 'Together', 'Beyond that', 'With purpose', 'Driven by passion',
                    'With unwavering commitment', 'United by vision', 'Fueled by dreams', 'Guided by purpose', 'Empowered by belief',
                    'Through collective action', 'With hearts aligned', 'Standing together', 'Rising above', 'Breaking through'
                ],
                openings: [
                    'Dare to dream bigger',
                    'The future belongs to the bold',
                    'Every great journey begins with a single step',
                    'What if we told you',
                    'In the pursuit of greatness'
                ]
            },
            storytelling: {
                adjectives: [
                    'remarkable', 'extraordinary', 'authentic', 'meaningful', 'purposeful',
                    'compelling', 'unforgettable', 'heartfelt', 'genuine', 'profound',
                    'captivating', 'enduring', 'timeless', 'treasured', 'cherished'
                ],
                verbs: [
                    'began', 'discovered', 'journeyed', 'realized', 'embraced',
                    'unfolded', 'emerged', 'evolved', 'blossomed', 'flourished',
                    'awakened', 'uncovered', 'witnessed', 'experienced', 'transformed'
                ],
                connectors: [
                    'And then', 'This led to', 'From there', 'Along the way', 'In that moment',
                    'As fate would have it', 'Little did we know', 'What happened next', 'The turning point came', 'Everything changed when',
                    'Looking back', 'Fast forward to today', 'The rest, as they say', 'And so began', 'This spark ignited'
                ],
                openings: [
                    'Every story has a beginning',
                    'It all started with a simple idea',
                    'Picture this',
                    'Once upon a time in business',
                    'Before we tell you who we are'
                ]
            }
        };

        // Expanded industry contexts (10 industries)
        this.industryContexts = {
            technology: {
                challenges: [
                    'digital transformation hurdles', 'innovation gaps', 'scalability bottlenecks',
                    'user experience friction', 'legacy system limitations', 'security vulnerabilities',
                    'integration complexity', 'talent shortages', 'rapid obsolescence'
                ],
                solutions: [
                    'cutting-edge platforms', 'seamless integration', 'intelligent automation',
                    'intuitive interfaces', 'cloud-native architecture', 'AI-powered insights',
                    'agile methodologies', 'DevOps excellence', 'zero-trust security'
                ],
                outcomes: [
                    'increased efficiency', 'enhanced productivity', 'digital excellence',
                    'competitive advantage', 'faster time-to-market', 'reduced operational costs',
                    'improved user satisfaction', 'scalable growth', 'innovation leadership'
                ]
            },
            healthcare: {
                challenges: [
                    'patient care gaps', 'accessibility barriers', 'administrative burden',
                    'treatment delays', 'data silos', 'regulatory compliance',
                    'care coordination issues', 'rising costs', 'provider burnout'
                ],
                solutions: [
                    'patient-centered care', 'telehealth platforms', 'streamlined workflows',
                    'interoperable systems', 'predictive analytics', 'care coordination tools',
                    'automated compliance', 'value-based models', 'wellness programs'
                ],
                outcomes: [
                    'improved patient outcomes', 'better care experience', 'healthier communities',
                    'reduced readmissions', 'greater access', 'lower costs',
                    'enhanced provider satisfaction', 'faster diagnoses', 'preventive care success'
                ]
            },
            finance: {
                challenges: [
                    'financial complexity', 'security concerns', 'market volatility',
                    'trust deficits', 'regulatory pressure', 'fraud risks',
                    'customer expectations', 'legacy infrastructure', 'digital disruption'
                ],
                solutions: [
                    'simplified processes', 'robust security', 'strategic guidance',
                    'transparent practices', 'real-time insights', 'fraud detection',
                    'personalized services', 'digital platforms', 'automated compliance'
                ],
                outcomes: [
                    'financial confidence', 'wealth growth', 'peace of mind',
                    'lasting prosperity', 'trusted relationships', 'regulatory compliance',
                    'customer loyalty', 'operational efficiency', 'market leadership'
                ]
            },
            retail: {
                challenges: [
                    'customer expectations', 'market competition', 'inventory challenges',
                    'brand differentiation', 'omnichannel complexity', 'supply chain disruption',
                    'price sensitivity', 'customer retention', 'seasonal fluctuations'
                ],
                solutions: [
                    'personalized experiences', 'unique offerings', 'smart inventory',
                    'authentic connections', 'unified commerce', 'supply chain visibility',
                    'dynamic pricing', 'loyalty programs', 'demand forecasting'
                ],
                outcomes: [
                    'customer loyalty', 'market leadership', 'brand love',
                    'sustainable growth', 'higher margins', 'reduced waste',
                    'seamless shopping', 'repeat purchases', 'viral advocacy'
                ]
            },
            education: {
                challenges: [
                    'learning gaps', 'engagement issues', 'accessibility barriers',
                    'outdated methods', 'assessment limitations', 'resource constraints',
                    'skill mismatches', 'dropout rates', 'digital divide'
                ],
                solutions: [
                    'innovative learning', 'engaging experiences', 'inclusive access',
                    'modern approaches', 'adaptive assessment', 'resource optimization',
                    'skill-based curriculum', 'support systems', 'digital equity'
                ],
                outcomes: [
                    'empowered learners', 'knowledge growth', 'skill mastery',
                    'brighter futures', 'improved retention', 'career readiness',
                    'lifelong learning', 'educational equity', 'community impact'
                ]
            },
            manufacturing: {
                challenges: [
                    'production inefficiency', 'quality control issues', 'supply chain disruptions',
                    'equipment downtime', 'labor shortages', 'sustainability pressures',
                    'cost management', 'safety concerns', 'demand variability'
                ],
                solutions: [
                    'smart automation', 'predictive maintenance', 'resilient supply chains',
                    'IoT integration', 'workforce development', 'sustainable practices',
                    'lean manufacturing', 'safety systems', 'demand planning'
                ],
                outcomes: [
                    'operational excellence', 'zero defects', 'supply resilience',
                    'maximum uptime', 'skilled workforce', 'environmental leadership',
                    'cost optimization', 'safety excellence', 'market responsiveness'
                ]
            },
            hospitality: {
                challenges: [
                    'guest expectations', 'staff turnover', 'seasonal demands',
                    'online reputation', 'operational efficiency', 'personalization at scale',
                    'health and safety', 'sustainability expectations', 'booking complexity'
                ],
                solutions: [
                    'exceptional experiences', 'employee engagement', 'flexible operations',
                    'reputation management', 'process automation', 'guest recognition',
                    'safety protocols', 'eco-friendly practices', 'unified booking'
                ],
                outcomes: [
                    'guest delight', 'employee satisfaction', 'year-round success',
                    'five-star reviews', 'streamlined operations', 'loyalty and advocacy',
                    'trusted safety', 'sustainable hospitality', 'revenue growth'
                ]
            },
            nonprofit: {
                challenges: [
                    'funding limitations', 'donor engagement', 'impact measurement',
                    'volunteer management', 'awareness gaps', 'operational constraints',
                    'mission creep', 'stakeholder alignment', 'sustainable growth'
                ],
                solutions: [
                    'diversified funding', 'donor relationships', 'impact frameworks',
                    'volunteer platforms', 'storytelling campaigns', 'lean operations',
                    'focused mission', 'stakeholder engagement', 'scalable programs'
                ],
                outcomes: [
                    'expanded impact', 'donor loyalty', 'measurable change',
                    'volunteer dedication', 'community awareness', 'efficient operations',
                    'mission achievement', 'unified action', 'lasting transformation'
                ]
            },
            realestate: {
                challenges: [
                    'market volatility', 'buyer expectations', 'property visibility',
                    'transaction complexity', 'trust building', 'competitive pressure',
                    'regulatory requirements', 'virtual viewing needs', 'lead generation'
                ],
                solutions: [
                    'market intelligence', 'personalized matching', 'digital showcasing',
                    'streamlined transactions', 'transparent processes', 'differentiated service',
                    'compliance expertise', 'virtual tours', 'targeted marketing'
                ],
                outcomes: [
                    'successful transactions', 'satisfied buyers and sellers', 'property sold faster',
                    'smooth closings', 'trusted partnerships', 'market leadership',
                    'compliant operations', 'modern experience', 'quality leads'
                ]
            },
            consulting: {
                challenges: [
                    'client acquisition', 'value demonstration', 'project scope creep',
                    'talent retention', 'knowledge management', 'competitive differentiation',
                    'pricing pressure', 'delivery consistency', 'scaling expertise'
                ],
                solutions: [
                    'thought leadership', 'measurable outcomes', 'clear methodologies',
                    'expert development', 'knowledge platforms', 'unique frameworks',
                    'value-based pricing', 'delivery excellence', 'team leverage'
                ],
                outcomes: [
                    'trusted advisor status', 'proven ROI', 'on-budget delivery',
                    'expert retention', 'institutional knowledge', 'market positioning',
                    'premium positioning', 'client satisfaction', 'scalable impact'
                ]
            },
            default: {
                challenges: [
                    'market challenges', 'customer needs', 'operational hurdles',
                    'growth barriers', 'competition pressure', 'resource limitations',
                    'change management', 'quality consistency', 'innovation gaps'
                ],
                solutions: [
                    'innovative solutions', 'customer focus', 'efficient operations',
                    'strategic growth', 'competitive advantages', 'resource optimization',
                    'change leadership', 'quality systems', 'innovation culture'
                ],
                outcomes: [
                    'measurable success', 'satisfied customers', 'sustainable growth',
                    'market leadership', 'competitive edge', 'optimal performance',
                    'organizational agility', 'consistent quality', 'continuous innovation'
                ]
            }
        };

        // Variation seeds for unique story generation
        this.variationSeed = 0;
    }

    /**
     * Get a random element from array with variation
     */
    randomFrom(array) {
        this.variationSeed = (this.variationSeed + 1) % 1000;
        const index = (Date.now() + this.variationSeed) % array.length;
        return array[index];
    }

    /**
     * Get multiple unique random elements
     */
    randomMultiple(array, count) {
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, array.length));
    }

    /**
     * Generate a complete story based on brand data and story type
     */
    generateStory(brandData, storyType, options = {}) {
        const tone = options.tone || 'professional';
        const style = this.toneStyles[tone] || this.toneStyles.professional;
        const industryKey = brandData.industry?.toLowerCase().replace(/\s+/g, '') || 'default';
        const industry = this.industryContexts[industryKey] || this.industryContexts.default;

        let story = {};

        switch (storyType) {
            case 'brand-origin':
                story = this.generateBrandOriginStory(brandData, style, industry);
                break;
            case 'product-launch':
                story = this.generateProductLaunchStory(brandData, style, industry);
                break;
            case 'customer-success':
                story = this.generateCustomerSuccessStory(brandData, style, industry);
                break;
            case 'vision-narrative':
                story = this.generateVisionNarrative(brandData, style, industry);
                break;
            case 'narrative-architecture':
                story = this.generateNarrativeArchitecture(brandData, style, industry);
                break;
            default:
                story = this.generateBrandOriginStory(brandData, style, industry);
        }

        return {
            id: uuidv4(),
            brandId: brandData.id,
            title: story.title,
            content: story.content,
            storyType: storyType,
            narrativeElements: JSON.stringify(story.elements),
            tone: tone,
            wordCount: this.countWords(story.content)
        };
    }

    generateBrandOriginStory(brand, style, industry) {
        const adj1 = this.randomFrom(style.adjectives);
        const adj2 = this.randomFrom(style.adjectives.filter(a => a !== adj1));
        const verb = this.randomFrom(style.verbs);
        const connector = this.randomFrom(style.connectors);
        const opening = this.randomFrom(style.openings);
        const challenge = this.randomFrom(industry.challenges);
        const solution = this.randomFrom(industry.solutions);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `The ${brand.name} Story: How We're Redefining ${brand.industry || 'Excellence'}`;

        const content = `
## The Beginning

${opening}, every ${adj1} journey begins with a single question. For ${brand.name}, that question was simple yet profound: ${brand.mission ? `"${brand.mission}"` : '"How can we make a real difference?"'}

${brand.foundingStory || `In an industry facing ${challenge}, we saw not obstacles, but opportunities. We believed there had to be a better way—a way to ${verb} meaningful change through ${solution} and create lasting impact.`}

## Our Mission

${brand.mission || `We exist to transform ${challenge} into ${outcome}. Every decision we make, every innovation we pursue, is guided by this singular purpose.`}

${connector}, our values aren't just words on a wall. They're the principles that guide everything we do:

${brand.values ? `**${brand.values}**` : '**Innovation, Integrity, Impact** — These aren\'t just ideals. They\'re our compass.'}

## Who We Serve

${brand.targetAudience ? `We're here for ${brand.targetAudience}. We understand their challenges, their aspirations, and their dreams. Every feature we build, every service we offer, is designed with them in mind.` : 'We serve those who dare to expect more—individuals and organizations ready to embrace transformation and achieve extraordinary results.'}

## What Makes Us Different

${brand.uniqueProposition || `What sets us apart? It's our ${adj2} commitment to ${outcome}. We don't just meet expectations; we redefine them through ${solution}.`}

${brand.tagline ? `\n**${brand.tagline}**` : ''}

## Join Our Journey

The ${brand.name} story isn't just ours to tell—it's a story we're writing together with everyone who believes in our vision. ${brand.vision || 'Together, we\'re building something extraordinary that will shape the future.'}

*This is just the beginning. The best chapters are yet to be written.*
        `.trim();

        return {
            title,
            content,
            elements: {
                hook: opening,
                challenge: challenge,
                solution: solution,
                mission: brand.mission,
                values: brand.values,
                outcome: outcome
            }
        };
    }

    generateProductLaunchStory(brand, style, industry) {
        const adj1 = this.randomFrom(style.adjectives);
        const adj2 = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const opening = this.randomFrom(style.openings);
        const challenges = this.randomMultiple(industry.challenges, 2);
        const solution = this.randomFrom(industry.solutions);
        const outcomes = this.randomMultiple(industry.outcomes, 3);

        const title = `Introducing a ${adj1.charAt(0).toUpperCase() + adj1.slice(1)} Solution from ${brand.name}`;

        const content = `
## The Challenge

${opening}. ${brand.targetAudience || 'Today\'s market leaders'} face critical challenges: ${challenges.join(' and ')}. The old ways aren't working anymore. Something needs to change.

## The Insight

At ${brand.name}, we listened. We observed. We understood. And we realized that the answer wasn't just improvement—it was reinvention.

${brand.mission ? `Guided by our mission—"${brand.mission}"—we set out to create something different.` : 'We set out to create something that would genuinely transform the experience.'}

## The Solution

We're proud to introduce ${solution}—designed from the ground up to ${verb} real results.

${brand.uniqueProposition || 'This isn\'t just another offering. It\'s a fundamentally new approach that addresses the root causes, not just the symptoms.'}

### What Makes It Different

- **Built for ${brand.targetAudience || 'those who expect more'}** — Every feature designed with your needs in mind
- **Powered by ${adj1} thinking** — Innovation that goes beyond incremental improvements
- **Delivering ${outcomes[0]}** — Measurable results you can count on
- **Enabling ${outcomes[1]}** — Long-term transformation, not quick fixes

## The Impact

Imagine a world where ${challenges[0]} is no longer a barrier. Where ${brand.targetAudience || 'you'} can focus on what truly matters. Where ${outcomes[2]} is the norm, not the exception.

That's the world we're building.

${brand.vision || 'This is just the beginning of our journey together.'}

## Experience It Yourself

Ready to ${verb} your own transformation?

${brand.tagline ? `**${brand.tagline}**` : `**The future is here. Are you ready to embrace ${adj2} change?**`}
        `.trim();

        return {
            title,
            content,
            elements: {
                problems: challenges,
                insight: 'Market understanding and customer listening',
                solution: solution,
                benefits: outcomes,
                cta: 'Experience invitation'
            }
        };
    }

    generateCustomerSuccessStory(brand, style, industry) {
        const adj1 = this.randomFrom(style.adjectives);
        const adj2 = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const connector = this.randomFrom(style.connectors);
        const challenge = this.randomFrom(industry.challenges);
        const solution = this.randomFrom(industry.solutions);
        const outcomes = this.randomMultiple(industry.outcomes, 3);

        const title = `How ${brand.name} Transformed ${challenge.charAt(0).toUpperCase() + challenge.slice(1)} into ${outcomes[0].charAt(0).toUpperCase() + outcomes[0].slice(1)}`;

        const content = `
## The Starting Point

Like many in the ${brand.industry || 'industry'}, our customer faced a familiar challenge: ${challenge}. The pressure was mounting. Traditional approaches weren't delivering results. Something had to change.

They had tried other solutions, but none addressed the root cause. They needed something different—something ${adj1}.

## The Discovery

That's when they found ${brand.name}. ${brand.uniqueProposition || 'Our approach was different—focused not just on solving problems, but on creating lasting transformation.'}

${brand.mission ? `Aligned with our mission to "${brand.mission}", we knew we could help.` : 'We knew immediately that this was exactly the kind of challenge we were built to solve.'}

## The Transformation

Working together, we implemented ${solution}. The process was:

- **Collaborative** — True partnership at every step, with open communication
- **${adj1.charAt(0).toUpperCase() + adj1.slice(1)}** — Approaches that challenged the status quo
- **${adj2.charAt(0).toUpperCase() + adj2.slice(1)}** — Solutions tailored to specific needs
- **Results-Focused** — Every action tied to measurable outcomes

## The Results

The transformation was ${adj1}. Where once there was ${challenge}, now there is ${outcomes[0]}.

> "Working with ${brand.name} didn't just solve our problem—it transformed how we think about what's possible. ${connector}, we're now positioned for long-term success."

### Key Achievements
✓ Overcame ${challenge}
✓ Achieved ${outcomes[0]}
✓ Enabled ${outcomes[1]}
✓ Built foundation for ${outcomes[2]}

## What's Next

This success story is just one chapter. ${brand.vision || 'Together, we continue to push boundaries and create new possibilities.'}

${brand.tagline ? `**${brand.tagline}**` : '**Every challenge is an opportunity for transformation. What\'s your story?**'}
        `.trim();

        return {
            title,
            content,
            elements: {
                customer: 'Industry leader',
                before: challenge,
                transformation: solution,
                after: outcomes,
                future: brand.vision
            }
        };
    }

    generateVisionNarrative(brand, style, industry) {
        const adj1 = this.randomFrom(style.adjectives);
        const adj2 = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const opening = this.randomFrom(style.openings);
        const connector = this.randomFrom(style.connectors);
        const outcomes = this.randomMultiple(industry.outcomes, 3);

        const title = `The Future According to ${brand.name}: A Vision for Tomorrow`;

        const content = `
## Where We Are Today

${brand.name} stands at a ${adj1} crossroads. ${brand.mission ? `What began as a mission to "${brand.mission}"` : 'What began as a simple idea'} has grown into something much larger—a movement.

${brand.values ? `Guided by our core values of ${brand.values}, we've built a foundation for something extraordinary.` : 'We\'ve built a foundation for something extraordinary.'}

${opening}. And we're ready to lead the way forward.

## The Future We See

${brand.vision || `We envision a world where ${outcomes[0]} is not the exception, but the standard. A world where every organization, every individual, has access to the tools and support they need to thrive.`}

### Our ${adj1.charAt(0).toUpperCase() + adj1.slice(1)} Vision

Imagine a future where:

- **${outcomes[0].charAt(0).toUpperCase() + outcomes[0].slice(1)} is universal** — Not just for the few, but for everyone
- **${outcomes[1].charAt(0).toUpperCase() + outcomes[1].slice(1)} is achievable** — Clear pathways to success for all
- **${outcomes[2].charAt(0).toUpperCase() + outcomes[2].slice(1)} is sustainable** — Growth that lifts everyone and lasts

## How We'll Get There

This vision isn't just aspiration—it's a roadmap. We're committed to:

1. **Continuous Innovation** — Never settling for "good enough," always pushing boundaries
2. **Deep Partnership** — Growing together with ${brand.targetAudience || 'those we serve'}
3. **Measurable Impact** — Turning vision into reality, one milestone at a time
4. **${adj2.charAt(0).toUpperCase() + adj2.slice(1)} Leadership** — Setting the standard for others to follow

${brand.uniqueProposition || 'Our unique approach positions us to lead this transformation.'}

## The Roadmap

${connector}, we've laid out clear milestones:

**Phase 1: Foundation** (Now)
- Strengthening our core capabilities
- Building deeper relationships

**Phase 2: Expansion** (Near Future)
- Extending our reach
- Deepening our impact

**Phase 3: Transformation** (Long-term)
- Realizing our full vision
- Becoming the catalyst for industry-wide change

## Your Place in This Vision

The future we're building isn't ours alone—it belongs to everyone who shares our belief in what's possible.

${brand.targetAudience ? `For ${brand.targetAudience}, this vision means unlimited potential and a partner committed to their success.` : 'This vision means unlimited potential for all who join us.'}

${brand.tagline ? `\n**${brand.tagline}**` : '**The best is yet to come.**'}

*Will you help us write the next chapter? The future is waiting.*
        `.trim();

        return {
            title,
            content,
            elements: {
                present: 'Current foundation and achievements',
                vision: brand.vision,
                outcomes: outcomes,
                roadmap: 'Three-phase strategic path',
                invitation: 'Community building and partnership'
            }
        };
    }

    generateNarrativeArchitecture(brand, style, industry) {
        const adj = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const connector = this.randomFrom(style.connectors);
        const challenges = this.randomMultiple(industry.challenges, 2);
        const solution = this.randomFrom(industry.solutions);
        const outcomes = this.randomMultiple(industry.outcomes, 3);

        const title = `${brand.name}: The Complete Story — Mission, Values, Vision, and Impact`;

        const content = `
# The ${brand.name} Narrative

*A complete narrative architecture connecting purpose, principles, proof, and promise.*

---

## 🏛️ Our Foundation: The Mission

Every ${adj} organization is built on a foundation of purpose. For ${brand.name}, that purpose is crystal clear:

${brand.mission ? `> "${brand.mission}"` : `> "To transform ${challenges[0]} into ${outcomes[0]} for everyone we serve."`}

This isn't just a statement—it's our compass. Every decision, every innovation, every interaction is guided by this core purpose. When we face difficult choices, we return to this foundation.

---

## 💎 What We Stand For: Our Values

Values aren't what you say—they're what you do. At ${brand.name}, our values are lived every day:

${brand.values ? `**${brand.values}**` : '**Integrity** • **Innovation** • **Impact** • **Inclusion**'}

These principles shape:
- How we work with each other
- How we treat our partners and customers
- How we make tough decisions
- How we serve ${brand.targetAudience || 'our community'}

${connector}, these aren't aspirational—they're operational.

---

## 🌟 Proof in Action: Success Stories

The true measure of any organization is the impact it creates. Here's how we've brought our mission to life:

### The Challenges We Address

${challenges[0].charAt(0).toUpperCase() + challenges[0].slice(1)} and ${challenges[1]} affect countless ${brand.targetAudience || 'people and organizations'}. Traditional approaches weren't working. A new solution was needed.

### Our Approach

${brand.uniqueProposition || `We developed ${solution}—a fundamentally different way to ${verb} lasting change and achieve ${outcomes[0]}.`}

### The Transformation

Where once there were barriers, now there are bridges. Where once there was frustration, now there is ${outcomes[0]}. These aren't just results—they're lives and organizations transformed.

**Measurable Impact:**
- ✓ ${outcomes[0].charAt(0).toUpperCase() + outcomes[0].slice(1)}
- ✓ ${outcomes[1].charAt(0).toUpperCase() + outcomes[1].slice(1)}
- ✓ ${outcomes[2].charAt(0).toUpperCase() + outcomes[2].slice(1)}

---

## 🔭 Where We're Heading: The Vision

${brand.vision || `We see a future where ${outcomes[0]} is universal. Where every ${brand.targetAudience || 'person and organization'} has the tools and support to achieve their full potential.`}

### The Roadmap to Tomorrow

| Phase | Focus | Outcome |
|-------|-------|---------|
| **Now** | Building the foundation | Trust and proven results |
| **Next** | Expanding our reach | Deeper, wider impact |
| **Future** | Realizing the vision | Transformed industry |

---

## 🤝 Your Place in Our Story

This narrative isn't complete without you. ${brand.name} is more than a company—it's a community of believers, dreamers, and doers.

Whether you're a customer, a partner, or someone who shares our vision, you have a role to play in this story.

${brand.tagline ? `**${brand.tagline}**` : '**Together, we write the future.**'}

---

## 📐 The Architecture at a Glance

\`\`\`
    ┌─────────────────────────────────────┐
    │           🔭 VISION                 │
    │   ${(brand.vision || 'A transformed future for all').substring(0, 32)}...
    ├─────────────────────────────────────┤
    │         🌟 SUCCESS STORIES          │
    │   Proof that the mission works      │
    │   Real impact, real transformation  │
    ├─────────────────────────────────────┤
    │         💎 VALUES                   │
    │   ${(brand.values || 'Integrity • Innovation • Impact').substring(0, 32)}
    │   The principles we live by         │
    ├─────────────────────────────────────┤
    │         🏛️ MISSION                  │
    │   ${(brand.mission || 'Our core purpose and reason').substring(0, 32)}...
    │   The foundation of everything      │
    └─────────────────────────────────────┘
\`\`\`

*Every story we tell connects back to this architecture. Every action we take builds upon it. This is the ${brand.name} way.*
        `.trim();

        return {
            title,
            content,
            elements: {
                mission: brand.mission,
                values: brand.values,
                challenges: challenges,
                success: outcomes,
                vision: brand.vision,
                architecture: 'Mission → Values → Success → Vision'
            }
        };
    }

    countWords(text) {
        return text.split(/\s+/).filter(word => word.length > 0).length;
    }
}

module.exports = new StoryGenerator();
