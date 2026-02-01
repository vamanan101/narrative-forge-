/**
 * NarrativeForge - Story Editor Module
 * Handles story viewing and editing functionality
 */

const StoryEditor = {
    currentStory: null,
    isEditing: false,

    // Open story viewer
    openViewer(story) {
        this.currentStory = story;
        this.isEditing = false;

        const modal = document.getElementById('editorModal');
        const header = modal.querySelector('.modal-header h3');
        const titleInput = document.getElementById('editTitle');
        const contentInput = document.getElementById('editContent');
        const saveBtn = document.getElementById('saveEdit');

        header.textContent = 'View Story';
        titleInput.value = story.title;
        titleInput.readOnly = true;
        contentInput.value = story.content;
        contentInput.readOnly = true;
        saveBtn.style.display = 'none';

        modal.classList.add('active');
    },

    // Open story editor
    openEditor(story) {
        this.currentStory = story;
        this.isEditing = true;

        const modal = document.getElementById('editorModal');
        const header = modal.querySelector('.modal-header h3');
        const titleInput = document.getElementById('editTitle');
        const contentInput = document.getElementById('editContent');
        const saveBtn = document.getElementById('saveEdit');

        header.textContent = 'Edit Story';
        titleInput.value = story.title;
        titleInput.readOnly = false;
        contentInput.value = story.content;
        contentInput.readOnly = false;
        saveBtn.style.display = 'inline-flex';

        modal.classList.add('active');
    },

    // Close editor
    closeEditor() {
        const modal = document.getElementById('editorModal');
        modal.classList.remove('active');
        this.currentStory = null;
        this.isEditing = false;
    },

    // Save changes
    async saveChanges() {
        if (!this.currentStory || !this.isEditing) return;

        const titleInput = document.getElementById('editTitle');
        const contentInput = document.getElementById('editContent');

        const newTitle = titleInput.value.trim();
        const newContent = contentInput.value.trim();

        if (!newTitle || !newContent) {
            Utils.showToast('Title and content are required', 'warning');
            return;
        }

        try {
            const response = await API.updateStory(this.currentStory.id, {
                title: newTitle,
                content: newContent
            });

            if (response.success) {
                Utils.showToast('Story updated successfully!', 'success');
                this.closeEditor();

                // Refresh stories
                UI.filterStories('all');

                // Update current story in app state
                if (AppState.currentStory && AppState.currentStory.id === this.currentStory.id) {
                    AppState.currentStory = response.data;
                    UI.displayStory(response.data);
                }
            }
        } catch (error) {
            Utils.showToast('Failed to save changes', 'error');
            console.error(error);
        }
    },

    // Initialize editor events
    init() {
        const closeBtn = document.getElementById('closeEditor');
        const cancelBtn = document.getElementById('cancelEdit');
        const saveBtn = document.getElementById('saveEdit');

        closeBtn.addEventListener('click', () => this.closeEditor());
        cancelBtn.addEventListener('click', () => this.closeEditor());
        saveBtn.addEventListener('click', () => this.saveChanges());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeEditor();
            }
            if (e.ctrlKey && e.key === 's' && this.isEditing) {
                e.preventDefault();
                this.saveChanges();
            }
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    StoryEditor.init();
});
