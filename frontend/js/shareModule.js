/**
 * NarrativeForge - Share Module
 * Handles story sharing functionality
 */

const ShareModule = {
    currentStory: null,

    // Open share modal
    openModal(story) {
        this.currentStory = story;
        const modal = document.getElementById('shareModal');
        modal.classList.add('active');
    },

    // Close share modal
    closeModal() {
        const modal = document.getElementById('shareModal');
        modal.classList.remove('active');
        this.currentStory = null;
    },

    // Copy to clipboard
    async copyToClipboard() {
        if (!this.currentStory) return;

        const text = `${this.currentStory.title}\n\n${this.currentStory.content}`;

        try {
            await navigator.clipboard.writeText(text);
            Utils.showToast('Story copied to clipboard!', 'success');
            this.closeModal();
        } catch (error) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();

            try {
                document.execCommand('copy');
                Utils.showToast('Story copied to clipboard!', 'success');
            } catch (err) {
                Utils.showToast('Failed to copy to clipboard', 'error');
            }

            document.body.removeChild(textarea);
            this.closeModal();
        }
    },

    // Share to Twitter/X
    shareToTwitter() {
        if (!this.currentStory) return;

        const text = `Check out this story: "${this.currentStory.title}"\n\nCreated with NarrativeForge`;
        const url = window.location.href;

        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        window.open(twitterUrl, '_blank', 'width=600,height=400');

        Utils.showToast('Opening Twitter...', 'info');
        this.closeModal();
    },

    // Share to LinkedIn
    shareToLinkedIn() {
        if (!this.currentStory) return;

        const url = window.location.href;
        const title = this.currentStory.title;
        const summary = this.currentStory.content.substring(0, 200) + '...';

        const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        window.open(linkedInUrl, '_blank', 'width=600,height=400');

        Utils.showToast('Opening LinkedIn...', 'info');
        this.closeModal();
    },

    // Share to Facebook
    shareToFacebook() {
        if (!this.currentStory) return;

        const url = window.location.href;

        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(this.currentStory.title)}`;
        window.open(facebookUrl, '_blank', 'width=600,height=400');

        Utils.showToast('Opening Facebook...', 'info');
        this.closeModal();
    },

    // Download as text file
    downloadAsText() {
        if (!this.currentStory) return;

        const content = `${this.currentStory.title}\n${'='.repeat(this.currentStory.title.length)}\n\n${this.currentStory.content}`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${this.currentStory.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
        link.click();

        URL.revokeObjectURL(url);
        Utils.showToast('Story downloaded!', 'success');
        this.closeModal();
    },

    // Download as HTML
    downloadAsHTML() {
        if (!this.currentStory) return;

        const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.currentStory.title}</title>
    <style>
        body {
            font-family: 'Georgia', serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            line-height: 1.8;
            color: #333;
        }
        h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: #1a1a1a;
        }
        h2 {
            font-size: 1.5rem;
            margin-top: 2rem;
            color: #6366f1;
        }
        h3 {
            font-size: 1.25rem;
            margin-top: 1.5rem;
        }
        p {
            margin-bottom: 1rem;
        }
        blockquote {
            border-left: 4px solid #6366f1;
            padding-left: 1rem;
            margin: 1.5rem 0;
            font-style: italic;
            background: #f5f5f5;
            padding: 1rem;
        }
        .meta {
            font-size: 0.875rem;
            color: #666;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #eee;
        }
        .footer {
            margin-top: 3rem;
            padding-top: 1rem;
            border-top: 1px solid #eee;
            font-size: 0.875rem;
            color: #666;
            text-align: center;
        }
    </style>
</head>
<body>
    <article>
        <h1>${this.currentStory.title}</h1>
        <div class="meta">
            <span>Story Type: ${Utils.getStoryTypeName(this.currentStory.story_type)}</span> • 
            <span>${this.currentStory.word_count} words</span>
        </div>
        ${Utils.parseMarkdown(this.currentStory.content)}
    </article>
    <div class="footer">
        Created with NarrativeForge - Brand Storytelling Platform
    </div>
</body>
</html>`;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${this.currentStory.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.html`;
        link.click();

        URL.revokeObjectURL(url);
        Utils.showToast('Story downloaded as HTML!', 'success');
        this.closeModal();
    },

    // Handle share button clicks
    handleShare(platform) {
        switch (platform) {
            case 'copy':
                this.copyToClipboard();
                break;
            case 'twitter':
                this.shareToTwitter();
                break;
            case 'linkedin':
                this.shareToLinkedIn();
                break;
            case 'facebook':
                this.shareToFacebook();
                break;
            case 'download-text':
                this.downloadAsText();
                break;
            case 'download-html':
                this.downloadAsHTML();
                break;
            default:
                console.warn('Unknown share platform:', platform);
        }
    },

    // Initialize share module
    init() {
        const closeBtn = document.getElementById('closeShare');
        const modal = document.getElementById('shareModal');

        closeBtn.addEventListener('click', () => this.closeModal());

        // Handle share button clicks
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const platform = btn.dataset.platform;
                this.handleShare(platform);
            });
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    ShareModule.init();
});
