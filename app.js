// AI Prompt Generator JavaScript

class PromptGenerator {
    constructor() {
        this.topicInput = document.getElementById('topicInput');
        this.generateBtn = document.getElementById('generateBtn');
        this.outputSection = document.getElementById('outputSection');
        this.promptsContainer = document.getElementById('promptsContainer');
        this.emptyState = document.getElementById('emptyState');
        this.toast = document.getElementById('toast');
        
        this.expertRoles = [
            'strategic consultant', 'learning specialist', 'business mentor', 'productivity expert',
            'financial advisor', 'marketing strategist', 'career coach', 'skills development expert',
            'innovation consultant', 'research analyst', 'performance coach', 'digital transformation expert'
        ];
        
        this.init();
    }
    
    init() {
        this.generateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleGenerate();
        });
        
        this.topicInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleGenerate();
            }
        });
        
        this.topicInput.addEventListener('input', () => this.clearError());
    }
    
    handleGenerate() {
        const topic = this.topicInput.value.trim();
        
        if (!topic) {
            this.showError('Please enter a topic or idea');
            return;
        }
        
        this.setLoading(true);
        
        // Use setTimeout to simulate async behavior and ensure UI updates
        setTimeout(() => {
            try {
                const prompts = this.generatePrompts(topic);
                this.displayPrompts(prompts);
            } catch (error) {
                console.error('Error generating prompts:', error);
                this.showError('Failed to generate prompts. Please try again.');
            } finally {
                this.setLoading(false);
            }
        }, 1500);
    }
    
    generatePrompts(topic) {
        const randomRole = this.expertRoles[Math.floor(Math.random() * this.expertRoles.length)];
        
        return [
            {
                type: 'Role-Task-Format',
                content: this.generateRTFPrompt(topic, randomRole)
            },
            {
                type: 'Chain-of-Thought',
                content: this.generateChainOfThoughtPrompt(topic)
            },
            {
                type: 'Context-Aware Detailed',
                content: this.generateContextAwarePrompt(topic)
            },
            {
                type: 'Problem-Solution Focused',
                content: this.generateProblemSolutionPrompt(topic)
            }
        ];
    }
    
    generateRTFPrompt(topic, role) {
        const timeframes = ['30-day', '60-day', '90-day', 'comprehensive'];
        const formats = ['step-by-step guide', 'detailed action plan', 'structured framework', 'comprehensive roadmap'];
        const actions = ['daily tasks', 'weekly milestones', 'specific actions', 'targeted activities'];
        
        const timeframe = timeframes[Math.floor(Math.random() * timeframes.length)];
        const format = formats[Math.floor(Math.random() * formats.length)];
        const actionType = actions[Math.floor(Math.random() * actions.length)];
        
        if (topic.toLowerCase().includes('learn') || topic.toLowerCase().includes('skill')) {
            return `Act as an expert ${role} with 15+ years of experience in adult education and skill development. Create a personalized ${timeframe} learning strategy for "${topic}". Structure your response as a ${format} that includes: specific ${actionType}, recommended resources (books, courses, tools), practice exercises, progress tracking methods, and key milestones. Focus on practical application and measurable outcomes that can be achieved by someone with limited time but high motivation.`;
        } else if (topic.toLowerCase().includes('money') || topic.toLowerCase().includes('income') || topic.toLowerCase().includes('business')) {
            return `Act as a seasoned ${role} and business strategist with proven experience in helping people achieve "${topic}". Develop a ${format} that covers: market analysis, revenue stream identification, implementation strategies, risk management, and scaling tactics. Include specific ${actionType}, required tools/platforms, budget considerations, and realistic timeline expectations. Focus on legitimate, sustainable approaches that align with current market opportunities.`;
        } else {
            return `Act as a professional ${role} specializing in personal and professional development. Create a comprehensive ${timeframe} strategy to help someone achieve "${topic}". Your response should be formatted as a ${format} including: situation analysis, goal setting framework, ${actionType}, resource recommendations, potential obstacles and solutions, progress measurement criteria, and success indicators. Ensure the advice is actionable, realistic, and tailored to different skill levels.`;
        }
    }
    
    generateChainOfThoughtPrompt(topic) {
        if (topic.toLowerCase().includes('money') || topic.toLowerCase().includes('income')) {
            return `I want to achieve "${topic}" and need a systematic approach. Please guide me through this step-by-step process: Step 1: Analyze my current situation and identify 5-7 potential income streams or opportunities related to this goal. Step 2: Evaluate each opportunity based on startup costs, time investment, skill requirements, and potential returns. Step 3: Select the top 3 most viable options and explain why they're the best fit. Step 4: Create a detailed action plan for each selected option, including specific tasks for the first 30 days. Step 5: Identify potential challenges and provide pre-emptive solutions. Step 6: Establish metrics to track progress and determine when to pivot or scale. Step 7: Outline a timeline with realistic milestones and checkpoint reviews.`;
        } else if (topic.toLowerCase().includes('learn') || topic.toLowerCase().includes('skill')) {
            return `I want to "${topic}" effectively and efficiently. Please walk me through this learning framework: Step 1: Help me identify the specific skills or knowledge areas I should focus on, and explain why each is important. Step 2: Assess different learning methods (online courses, books, mentorship, practical projects) and recommend the best combination for my goal. Step 3: Create a structured learning schedule that balances theory and practice. Step 4: Suggest specific resources (courses, books, tools, communities) with reasoning for each recommendation. Step 5: Design practice exercises or projects that will reinforce my learning. Step 6: Establish progress checkpoints and methods to test my understanding. Step 7: Plan how to apply this new knowledge practically and continue growing beyond the initial learning phase.`;
        } else {
            return `I want to accomplish "${topic}" and need a strategic thinking process. Please guide me through these analytical steps: Step 1: Break down this goal into its core components and help me understand what success looks like. Step 2: Analyze my current state versus where I want to be, identifying the key gaps. Step 3: Research and present 5-6 different approaches or strategies people use to achieve this goal. Step 4: Evaluate each approach considering my constraints (time, resources, skills) and rank them by feasibility. Step 5: Select the top 2-3 strategies and create detailed implementation plans for each. Step 6: Identify potential obstacles, risks, and dependencies for each chosen strategy. Step 7: Establish a monitoring system with key performance indicators and decision points for strategy adjustments.`;
        }
    }
    
    generateContextAwarePrompt(topic) {
        const audiences = ['working professionals', 'entrepreneurs', 'students', 'career changers', 'busy parents'];
        const constraints = ['limited time (1-2 hours daily)', 'modest budget ($100-500)', 'no prior experience', 'competing priorities'];
        const characteristics = ['practical and actionable', 'time-efficient', 'results-oriented', 'beginner-friendly'];
        
        const audience = audiences[Math.floor(Math.random() * audiences.length)];
        const constraint = constraints[Math.floor(Math.random() * constraints.length)];
        const characteristic = characteristics[Math.floor(Math.random() * characteristics.length)];
        
        return `You are designing a comprehensive solution for ${audience} who want to "${topic}". Consider that your target audience has ${constraint} and needs an approach that is ${characteristic}. Provide a detailed strategy that includes: situational context and why this goal matters now, a realistic assessment of what's achievable in different timeframes (30/60/90 days), specific methodologies and frameworks to follow, required tools, resources, and initial investments, a detailed implementation roadmap with weekly focus areas, common mistakes to avoid and how to prevent them, ways to stay motivated and track meaningful progress, and adaptation strategies for different starting points and circumstances. Make your recommendations specific, current, and directly applicable to real-world scenarios.`;
    }
    
    generateProblemSolutionPrompt(topic) {
        return `Address the challenge of "${topic}" by taking a problem-solving approach. First, identify the 5-7 most common obstacles people face when trying to achieve this goal - consider barriers like lack of knowledge, time constraints, financial limitations, motivation challenges, and resource access. For each identified obstacle, provide two distinct solutions: one immediate action that can be taken within 48 hours to build momentum, and one comprehensive long-term strategy for sustainable progress. Focus on practical solutions that address root causes rather than symptoms. Include specific tactics for: overcoming analysis paralysis and getting started, maintaining consistency when motivation wanes, optimizing limited resources (time, money, connections), measuring progress and knowing when you're on track, pivoting strategies when initial approaches aren't working, and scaling efforts once you gain momentum. Conclude with a priority framework to help determine which obstacles to tackle first and which solutions will provide the highest impact relative to effort invested.`;
    }
    
    displayPrompts(prompts) {
        this.emptyState.classList.add('hidden');
        this.promptsContainer.innerHTML = '';
        this.promptsContainer.classList.remove('hidden');
        
        prompts.forEach((prompt, index) => {
            const promptCard = this.createPromptCard(prompt, index);
            this.promptsContainer.appendChild(promptCard);
        });
        
        // Animate cards in
        setTimeout(() => {
            const cards = document.querySelectorAll('.prompt-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, index * 150);
            });
        }, 100);
    }
    
    createPromptCard(prompt, index) {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        
        const copyBtnId = `copy-btn-${index}`;
        
        card.innerHTML = `
            <div class="prompt-header">
                <div class="prompt-type">${prompt.type}</div>
                <button class="copy-btn" id="${copyBtnId}">
                    <span class="copy-text">Copy</span>
                </button>
            </div>
            <p class="prompt-content">${prompt.content}</p>
        `;
        
        // Add event listener to the copy button
        const copyBtn = card.querySelector(`#${copyBtnId}`);
        copyBtn.addEventListener('click', () => this.copyPrompt(copyBtn, prompt.content));
        
        return card;
    }
    
    copyPrompt(button, content) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(content).then(() => {
                this.handleCopySuccess(button);
            }).catch(() => {
                this.fallbackCopy(content, button);
            });
        } else {
            this.fallbackCopy(content, button);
        }
    }
    
    fallbackCopy(content, button) {
        // Fallback copy method
        const textArea = document.createElement('textarea');
        textArea.value = content;
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.handleCopySuccess(button);
        } catch (err) {
            this.showToast('Failed to copy prompt');
        } finally {
            document.body.removeChild(textArea);
        }
    }
    
    handleCopySuccess(button) {
        const copyText = button.querySelector('.copy-text');
        copyText.textContent = 'Copied!';
        button.classList.add('copied');
        
        this.showToast('Prompt copied to clipboard!');
        
        setTimeout(() => {
            copyText.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    }
    
    setLoading(isLoading) {
        const btnText = this.generateBtn.querySelector('.btn-text');
        const spinner = this.generateBtn.querySelector('.loading-spinner');
        
        if (isLoading) {
            this.generateBtn.disabled = true;
            this.generateBtn.classList.add('loading');
            btnText.style.opacity = '0';
            spinner.classList.remove('hidden');
        } else {
            this.generateBtn.disabled = false;
            this.generateBtn.classList.remove('loading');
            btnText.style.opacity = '1';
            spinner.classList.add('hidden');
        }
    }
    
    showError(message) {
        this.topicInput.style.borderColor = 'var(--color-error)';
        this.showToast(message);
    }
    
    clearError() {
        this.topicInput.style.borderColor = '';
    }
    
    showToast(message) {
        const toastMessage = this.toast.querySelector('.toast-message');
        toastMessage.textContent = message;
        
        this.toast.classList.add('show');
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.promptGenerator = new PromptGenerator();
});