const { v4: uuidv4 } = require('uuid');

/**
 * NarrativeForge Story Generator Engine
 * Generates compelling brand stories using narrative architecture principles
 */
class StoryGenerator {
    constructor() {
        this.toneStyles = {
            professional: {
                adjectives: ['innovative', 'strategic', 'transformative', 'impactful', 'forward-thinking'],
                verbs: ['deliver', 'achieve', 'transform', 'empower', 'drive'],
                connectors: ['Furthermore', 'Additionally', 'Moreover', 'Consequently', 'As a result']
            },
            casual: {
                adjectives: ['amazing', 'incredible', 'awesome', 'game-changing', 'exciting'],
                verbs: ['create', 'build', 'make', 'help', 'bring'],
                connectors: ['Plus', 'And', 'Also', 'So', 'That\'s why']
            },
            inspirational: {
                adjectives: ['visionary', 'revolutionary', 'groundbreaking', 'pioneering', 'bold'],
                verbs: ['ignite', 'inspire', 'revolutionize', 'elevate', 'champion'],
                connectors: ['Imagine', 'Together', 'Beyond that', 'With purpose', 'Driven by passion']
            },
            storytelling: {
                adjectives: ['remarkable', 'extraordinary', 'authentic', 'meaningful', 'purposeful'],
                verbs: ['began', 'discovered', 'journeyed', 'realized', 'embraced'],
                connectors: ['And then', 'This led to', 'From there', 'Along the way', 'In that moment']
            }
        };

        this.industryContexts = {
            technology: {
                challenges: ['digital transformation', 'innovation gaps', 'scalability issues', 'user experience friction'],
                solutions: ['cutting-edge solutions', 'seamless integration', 'intelligent automation', 'intuitive platforms'],
                outcomes: ['increased efficiency', 'enhanced productivity', 'digital excellence', 'competitive advantage']
            },
            healthcare: {
                challenges: ['patient care gaps', 'accessibility barriers', 'administrative burden', 'treatment delays'],
                solutions: ['patient-centered care', 'accessible solutions', 'streamlined processes', 'timely interventions'],
                outcomes: ['improved outcomes', 'better patient experience', 'healthier communities', 'lives transformed']
            },
            finance: {
                challenges: ['financial complexity', 'security concerns', 'market volatility', 'trust deficits'],
                solutions: ['simplified processes', 'robust security', 'strategic guidance', 'transparent practices'],
                outcomes: ['financial confidence', 'wealth growth', 'peace of mind', 'lasting prosperity']
            },
            retail: {
                challenges: ['customer expectations', 'market competition', 'inventory challenges', 'brand differentiation'],
                solutions: ['personalized experiences', 'unique offerings', 'smart operations', 'authentic connections'],
                outcomes: ['customer loyalty', 'market leadership', 'brand love', 'sustainable growth']
            },
            education: {
                challenges: ['learning gaps', 'engagement issues', 'accessibility barriers', 'outdated methods'],
                solutions: ['innovative learning', 'engaging experiences', 'inclusive access', 'modern approaches'],
                outcomes: ['empowered learners', 'knowledge growth', 'skill mastery', 'brighter futures']
            },
            default: {
                challenges: ['market challenges', 'customer needs', 'operational hurdles', 'growth barriers'],
                solutions: ['innovative solutions', 'customer focus', 'efficient operations', 'strategic growth'],
                outcomes: ['measurable success', 'satisfied customers', 'sustainable growth', 'market leadership']
            }
        };
    }

    /**
     * Generate a complete story based on brand data and story type
     */
    generateStory(brandData, storyType, options = {}) {
        const tone = options.tone || 'professional';
        const style = this.toneStyles[tone] || this.toneStyles.professional;
        const industry = this.industryContexts[brandData.industry?.toLowerCase()] || this.industryContexts.default;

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
        const adj = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const connector = this.randomFrom(style.connectors);
        const challenge = this.randomFrom(industry.challenges);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `The ${brand.name} Story: How We're Redefining ${brand.industry || 'Excellence'}`;

        const content = `
## The Beginning

Every ${adj} journey begins with a single question. For ${brand.name}, that question was simple yet profound: ${brand.mission ? `"${brand.mission}"` : '"How can we make a real difference?"'}

${brand.foundingStory || `In an industry facing ${challenge}, we saw not obstacles, but opportunities. We believed there had to be a better way—a way to ${verb} meaningful change and create lasting impact.`}

## Our Mission

${brand.mission || `We exist to transform ${challenge} into ${outcome}. Every decision we make, every innovation we pursue, is guided by this singular purpose.`}

${connector}, our values aren't just words on a wall. They're the principles that guide everything we do:

${brand.values ? `**${brand.values}**` : '**Innovation, Integrity, Impact** — These aren\'t just ideals. They\'re our compass.'}

## Who We Serve

${brand.targetAudience ? `We're here for ${brand.targetAudience}. We understand their challenges, their aspirations, and their dreams.` : 'We serve those who dare to expect more—individuals and organizations ready to embrace transformation.'}

## Our Promise

${brand.uniqueProposition || `What sets us apart? It's our unwavering commitment to ${outcome}. We don't just meet expectations; we redefine them.`}

${brand.tagline ? `\n**${brand.tagline}**` : ''}

## Join Our Journey

The ${brand.name} story isn't just ours to tell—it's a story we're writing together with everyone who believes in our vision. ${brand.vision || 'Together, we\'re building something extraordinary.'}

*This is just the beginning.*
    `.trim();

        return {
            title,
            content,
            elements: {
                hook: 'Origin question',
                challenge: challenge,
                mission: brand.mission,
                values: brand.values,
                outcome: outcome
            }
        };
    }

    generateProductLaunchStory(brand, style, industry) {
        const adj = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const challenge = this.randomFrom(industry.challenges);
        const solution = this.randomFrom(industry.solutions);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `Introducing a ${adj.charAt(0).toUpperCase() + adj.slice(1)} Solution from ${brand.name}`;

        const content = `
## The Challenge

${brand.targetAudience || 'Today\'s market leaders'} face a critical challenge: ${challenge}. The old ways aren't working anymore. Something needs to change.

## The Insight

At ${brand.name}, we listened. We observed. We understood. And we realized that the answer wasn't just improvement—it was reinvention.

${brand.mission ? `Guided by our mission—${brand.mission}—we set out to create something different.` : 'We set out to create something that would genuinely transform the experience.'}

## The Solution

We're proud to introduce ${solution}—designed from the ground up to ${verb} real results.

${brand.uniqueProposition || 'This isn\'t just another offering. It\'s a fundamentally new approach that addresses the root causes, not just the symptoms.'}

### What Makes It Different

- **Built for ${brand.targetAudience || 'those who expect more'}** — Every feature designed with your needs in mind
- **Powered by ${adj} thinking** — Innovation that goes beyond incremental improvements  
- **Delivering ${outcome}** — Measurable results you can count on

## The Impact

Imagine a world where ${challenge} is no longer a barrier. Where ${brand.targetAudience || 'you'} can focus on what truly matters. That's the world we're building.

${brand.vision || 'This is just the beginning of our journey together.'}

## Experience It Yourself

Ready to ${verb} your own transformation? 

${brand.tagline ? `**${brand.tagline}**` : '**The future is here. Are you ready?**'}
    `.trim();

        return {
            title,
            content,
            elements: {
                problem: challenge,
                insight: 'Market understanding',
                solution: solution,
                benefits: outcome,
                cta: 'Experience invitation'
            }
        };
    }

    generateCustomerSuccessStory(brand, style, industry) {
        const adj = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const challenge = this.randomFrom(industry.challenges);
        const solution = this.randomFrom(industry.solutions);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `How ${brand.name} Transformed ${challenge.charAt(0).toUpperCase() + challenge.slice(1)} into ${outcome.charAt(0).toUpperCase() + outcome.slice(1)}`;

        const content = `
## The Starting Point

Like many in the ${brand.industry || 'industry'}, our customer faced a familiar challenge: ${challenge}. The pressure was mounting. Traditional approaches weren't delivering results. Something had to change.

## The Discovery

That's when they found ${brand.name}. ${brand.uniqueProposition || 'Our approach was different—focused not just on solving problems, but on creating lasting transformation.'}

${brand.mission ? `Aligned with our mission to "${brand.mission}", we knew we could help.` : 'We knew immediately that this was exactly the kind of challenge we were built to solve.'}

## The Transformation

Working together, we implemented ${solution}. The process was:

- **Collaborative** — True partnership at every step
- **${adj.charAt(0).toUpperCase() + adj.slice(1)}** — Approaches that challenged the status quo
- **Results-Focused** — Every action tied to measurable outcomes

## The Results

The transformation was ${adj}. Where once there was ${challenge}, now there is ${outcome}.

> "Working with ${brand.name} didn't just solve our problem—it transformed how we think about what's possible."

### Key Achievements
✓ Overcame ${challenge}  
✓ Achieved ${outcome}  
✓ Built foundation for continued growth

## What's Next

This success story is just one chapter. ${brand.vision || 'Together, we continue to push boundaries and create new possibilities.'}

${brand.tagline ? `**${brand.tagline}**` : '**Every challenge is an opportunity for transformation.**'}
    `.trim();

        return {
            title,
            content,
            elements: {
                customer: 'Industry leader',
                before: challenge,
                transformation: solution,
                after: outcome,
                future: brand.vision
            }
        };
    }

    generateVisionNarrative(brand, style, industry) {
        const adj = this.randomFrom(style.adjectives);
        const verb = this.randomFrom(style.verbs);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `The Future According to ${brand.name}: A Vision for Tomorrow`;

        const content = `
## Where We Are Today

${brand.name} stands at a ${adj} crossroads. ${brand.mission ? `What began as a mission to "${brand.mission}"` : 'What began as a simple idea'} has grown into something much larger—a movement.

${brand.values ? `Guided by our core values of ${brand.values}, we've built a foundation for something extraordinary.` : 'We\'ve built a foundation for something extraordinary.'}

## The Future We See

${brand.vision || `We envision a world where ${outcome} is not the exception, but the standard. A world where every organization, every individual, has access to the tools and support they need to thrive.`}

### Our ${adj.charAt(0).toUpperCase() + adj.slice(1)} Vision

Imagine a future where:

- **Barriers become bridges** — What once held people back now propels them forward
- **Potential becomes reality** — Every dream has a pathway to achievement
- **Success becomes shared** — Growth that lifts everyone

## How We'll Get There

This vision isn't just aspiration—it's a roadmap. We're committed to:

1. **Continuous Innovation** — Never settling for "good enough"
2. **Deep Partnership** — Growing together with ${brand.targetAudience || 'those we serve'}
3. **Measurable Impact** — Turning vision into ${outcome}

${brand.uniqueProposition || 'Our unique approach positions us to lead this transformation.'}

## Your Place in This Vision

The future we're building isn't ours alone—it belongs to everyone who shares our belief in what's possible.

${brand.targetAudience ? `For ${brand.targetAudience}, this vision means unlimited potential.` : 'This vision means unlimited potential for all who join us.'}

${brand.tagline ? `\n**${brand.tagline}**` : '**The best is yet to come.**'}

*Will you help us write the next chapter?*
    `.trim();

        return {
            title,
            content,
            elements: {
                present: 'Current foundation',
                vision: brand.vision,
                roadmap: 'Strategic path',
                invitation: 'Community building'
            }
        };
    }

    generateNarrativeArchitecture(brand, style, industry) {
        const adj = this.randomFrom(style.adjectives);
        const challenge = this.randomFrom(industry.challenges);
        const solution = this.randomFrom(industry.solutions);
        const outcome = this.randomFrom(industry.outcomes);

        const title = `${brand.name}: The Complete Story — Mission, Values, Vision, and Impact`;

        const content = `
# The ${brand.name} Narrative

## 🏛️ Our Foundation: The Mission

Every ${adj} organization is built on a foundation of purpose. For ${brand.name}, that purpose is clear:

${brand.mission ? `> "${brand.mission}"` : `> "To transform ${challenge} into ${outcome} for everyone we serve."`}

This isn't just a statement—it's our compass. Every decision, every innovation, every interaction is guided by this core purpose.

---

## 💎 What We Stand For: Our Values

Values aren't what you say—they're what you do. At ${brand.name}, our values are lived every day:

${brand.values ? `**${brand.values}**` : '**Integrity** • **Innovation** • **Impact** • **Inclusion**'}

These principles shape how we work, how we treat each other, and how we serve ${brand.targetAudience || 'our community'}.

---

## 🌟 Proof in Action: Success Stories

The true measure of any organization is the impact it creates. Here's how we've brought our mission to life:

### The Challenge We Address
${challenge.charAt(0).toUpperCase() + challenge.slice(1)} affects countless ${brand.targetAudience || 'people and organizations'}. Traditional approaches weren't working. A new solution was needed.

### Our Approach
${brand.uniqueProposition || `We developed ${solution}—a fundamentally different way to create ${outcome}.`}

### The Transformation
Where once there were barriers, now there are bridges. Where once there was frustration, now there is ${outcome}. These aren't just results—they're lives and organizations transformed.

---

## 🔭 Where We're Heading: The Vision

${brand.vision || `We see a future where ${outcome} is universal. Where every ${brand.targetAudience || 'person and organization'} has the tools and support to achieve their full potential.`}

### The Roadmap
1. **Now** → Building the foundation of trust and proven results
2. **Next** → Expanding our reach and deepening our impact  
3. **Future** → Realizing a world transformed by our collective efforts

---

## 🤝 Your Place in Our Story

This narrative isn't complete without you. ${brand.name} is more than a company—it's a community of believers, dreamers, and doers.

${brand.tagline ? `**${brand.tagline}**` : '**Together, we write the future.**'}

---

### The Architecture at a Glance

\`\`\`
    ┌─────────────────────────────────────┐
    │           🔭 VISION                 │
    │   ${(brand.vision || 'A transformed future').substring(0, 30)}...
    ├─────────────────────────────────────┤
    │         🌟 SUCCESS STORIES          │
    │   Proof that the mission works      │
    ├─────────────────────────────────────┤
    │         💎 VALUES                   │
    │   ${(brand.values || 'Integrity • Innovation • Impact').substring(0, 30)}
    ├─────────────────────────────────────┤
    │         🏛️ MISSION                  │
    │   ${(brand.mission || 'Our core purpose').substring(0, 30)}...
    └─────────────────────────────────────┘
\`\`\`

*Every story we tell connects back to this architecture. Every action we take builds upon it.*
    `.trim();

        return {
            title,
            content,
            elements: {
                mission: brand.mission,
                values: brand.values,
                success: 'Customer transformations',
                vision: brand.vision,
                architecture: 'Mission → Values → Success → Vision'
            }
        };
    }

    randomFrom(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    countWords(text) {
        return text.split(/\s+/).filter(word => word.length > 0).length;
    }
}

module.exports = new StoryGenerator();
