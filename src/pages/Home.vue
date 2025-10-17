<template>
  <div class="home-hero-container">
    <!-- Hero Section -->
    <section class="hero-section text-light">
      <div class="hero-inner container-fluid position-relative">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>

        <div class="hero-text">
          <h1 class="hero-title">Welcome back, Legal Researcher</h1>
          <p class="hero-subtitle">
            Discover cases, briefs, and AI-powered insights — all in one place.
          </p>
          <button class="btn btn-accent hero-btn" @click="openModal">
            Start a New Case Brief
          </button>
        </div>
      </div>
    </section>

    <!-- Cards Section -->
    <section class="cards-section">
      <div class="container-fluid">
        <div class="row g-3">
          <div class="col-12 col-lg-7">
            <div class="card-glass mb-3 fade-in">
              <h5>Quick Search</h5>
              <form @submit.prevent="doSearch" class="d-flex flex-column flex-sm-row gap-2">
                <input v-model="q" class="form-control" placeholder="Search by case name, citation, keywords..." />
                <button class="btn btn-outline-light"> Search</button>
              </form>

              <div v-if="results.length" class="mt-3">
                <div v-for="r in results" :key="r.id" class="search-result">
                  <div>
                    <strong>{{ r.title }}</strong>
                    <div class="text-muted small">{{ r.summary }}</div>
                  </div>
                  <router-link :to="{ name: 'CaseDetail', params: { id: r.id } }" class="btn btn-sm btn-link">
                    Open
                  </router-link>
                </div>
              </div>
              <div v-else class="mt-3">
                <div class="text-muted small mb-2">Try one of these popular searches:</div>
                <div class="d-flex flex-wrap gap-2">
                  <button v-for="s in suggested" :key="s" class="btn btn-sm btn-outline-light"
                    @click="q = s; doSearch()">{{ s }}</button>
                </div>
                <hr class="border-secondary-subtle" />
                <div class="small text-muted">Tips:</div>
                <ul class="small mb-0">
                  <li>Use quotes for exact phrases, e.g. "burden of proof"</li>
                  <li>Add a year to narrow: judicial review 2021</li>
                  <li>Filter by domain: property, contract, criminal</li>
                </ul>
              </div>
            </div>

            <div class="card-glass fade-in" style="animation-delay:140ms">
              <h5>Recent Activity</h5>
              <ul class="list-unstyled mb-0">
                <li v-for="judgment in latestJudgments" :key="judgment.id" class="border-bottom py-2 latest-judgment">
                  <router-link :to="{ name: 'CaseDetail', params: { id: judgment.id } }" class="text-white">
                    <strong>{{ judgment.title }}</strong>
                  </router-link>
                  <div class="text-muted small">{{ judgment.citation }}</div>
                </li>
              </ul>
            </div>

            <!-- My Draft Briefs Section -->
            <div class="card-glass fade-in mt-3">
              <h5>My Draft Briefs</h5>
              <ul class="list-unstyled mb-0">
                <li v-for="brief in savedBriefs" :key="brief.caseName" class="border-bottom py-2">
                  <strong>{{ brief.caseName }}</strong>
                  <div class="text-muted small">{{ brief.citations }}</div>

                  <div class="mt-2 d-flex flex-wrap gap-2">
                    <button class="btn btn-sm btn-outline-light" @click="editBrief(brief)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" @click="deleteBrief(brief.caseName)">Delete</button>

                    <!-- Analyze in AI Chat -->
                    <button class="btn btn-outline-secondary btn-sm" @click="$router.push({ name: 'Home' })">
                      ← Back to Home
                    </button>


                    <!-- ✅ Export PDF button goes here -->
                    <button class="btn btn-sm btn-outline-success" @click="exportBrief(brief)">
                      Export PDF
                    </button>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          <div class="col-12 col-lg-5">
            <div class="card-glass h-100 d-flex flex-column justify-content-between fade-in"
              style="animation-delay:220ms">
              <div>
                <h6>AI Insights</h6>
                <p class="small text-muted mb-2">
                  Ask the integrated LLM for summaries, citations, or precedent chains.
                </p>

                <!-- Dynamic prompt buttons -->
                <div class="d-flex flex-column gap-2">
                  <button v-for="p in prompts" :key="p" class="btn btn-sm btn-outline-light text-start"
                    @click="openLLMChat(p)">
                    {{ p }}
                  </button>
                </div>
              </div>

              <!-- Direct Chat Launch -->
              <div>
                <router-link :to="{ name: 'LLMChat' }" class="btn btn-accent w-100">
                  Open AI Chat
                </router-link>
              </div>
            </div>
          </div>

        </div>

        <div class="row g-3 mt-1">
          <div class="col-12 col-md-4" v-for="(f, idx) in features" :key="idx">
            <div class="card-glass feature-card fade-in" :style="{ animationDelay: (idx * 120) + 'ms' }">
              <div class="feature-icon">{{ f.icon }}</div>
              <h6 class="mb-1">{{ f.title }}</h6>
              <p class="text-muted small mb-0">{{ f.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Latest Judgments Preview -->
        <div class="card-glass mt-3 fade-in" style="animation-delay:300ms">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="mb-0">Latest Judgments</h6>
            <router-link to="/search" class="btn btn-sm btn-outline-light">View All</router-link>
          </div>
          <ul class="list-unstyled mb-0">
            <li v-for="judgment in latestJudgments" :key="judgment.id" class="border-bottom py-2">
              <router-link :to="{ name: 'CaseDetail', params: { id: judgment.id } }" class="text-white">
                <strong>{{ judgment.title }}</strong>
              </router-link>
              <div class="text-muted small">{{ judgment.citation }}</div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Modal: New Case Brief -->
    <transition name="fade">
      <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
        <transition name="scale-fade">
          <div class="modal-box" @keydown.stop>
            <h5 class="modal-title">📝 New Case Brief</h5>
            <p class="text-muted">Create a structured case brief with the following template.</p>

            <div class="modal-body">
              <label class="form-label">Case Name</label>
              <input type="text" class="form-control mb-3" v-model="form.caseName" @input="saveDraft"
                placeholder="e.g., State vs. Khan" />

              <label class="form-label">Key Issues</label>
              <textarea class="form-control mb-3" rows="3" v-model="form.keyIssues" @input="saveDraft"
                placeholder="List the key issues here, one per line"></textarea>

              <label class="form-label">Holding</label>
              <textarea class="form-control mb-3" rows="3" v-model="form.holding" @input="saveDraft"
                placeholder="Summarize the court's holding"></textarea>

              <label class="form-label">Citations</label>
              <input type="text" class="form-control mb-3" v-model="form.citations" @input="saveDraft"
                placeholder="e.g., 2024 SCC 112" />
            </div>

            <div class="modal-footer">
              <button class="btn btn-outline-light me-2" @click="closeModal">Cancel</button>
              <button class="btn btn-accent btn-generate" :disabled="saving" @click="generateBrief">
                <span v-if="!saving && !success">Generate Brief</span>
                <span v-if="saving" class="btn-spinner"></span>
                <span v-if="success">Saved ✓</span>
              </button>
            </div>

            <div v-if="success" class="success-overlay">
              <div class="checkmark">
                <div class="checkmark_stem"></div>
                <div class="checkmark_kick"></div>
              </div>
              <div class="success-text">Brief Saved</div>
            </div>
          </div>
        </transition>
      </div>
    </transition>


  </div>
</template>

<script>
export default {
  data() {
    return {
      savedBriefs: [],
      showModal: false,
      saving: false,
      success: false,
      form: {
        caseName: 'State vs. Khan',
        keyIssues: '- Whether the arrest was lawful\n- Chain of evidence in digital forensics',
        holding: 'The court upheld the arrest as constitutional under prevailing digital evidence standards.',
        citations: '2024 SCC 112'
      },
      q: '',
      stats: [
        { title: '1,234', desc: 'Cases Available', counter: true },
        { title: '3,578', desc: 'Search Results', counter: true },
        { title: '1,500+', desc: 'Legal Insights', counter: true },
      ],
      results: [],
      suggested: ['Corporate Law', 'Contract Disputes', 'Criminal Law'],
      activity: [
        { text: 'Case Review: "Johnson v. Warden"', t: '3 minutes ago' },
        { text: 'Document Brief: "Stewart v. State"', t: '12 minutes ago' },
        { text: 'Summary created for "Smith v. Smith"', t: '1 hour ago' },
      ],
      prompts: ['Summarize Case', 'Find Precedent', 'Create Citation'],
      features: [
        { icon: '📑', title: 'Case Summaries', desc: 'Quick access to case summaries.' },
        { icon: '💬', title: 'AI Chat', desc: 'Chat with AI for case insights.' },
        { icon: '🔍', title: 'Advanced Search', desc: 'Find case details instantly.' },
      ],
      latestJudgments: [
        { id: 1, title: 'Johnson v. Warden', citation: 'Civ. No. 19-412' },
        { id: 2, title: 'Stewart v. State', citation: 'Crim. No. 21-101' },
        { id: 3, title: 'Smith v. Smith', citation: 'Fam. No. 22-303' },
      ]
    };
  },

  methods: {
    doSearch() {
      // Search logic goes here
    },

    openModal() {
      this.showModal = true;
      this.$nextTick(() => {
        document.body.classList.add('modal-open');
        document.addEventListener('keydown', this.onEsc);
      });
    },

    closeModal() {
      this.showModal = false;
      this.success = false;
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', this.onEsc);
    },

    loadAllBriefs() {
      const raw = localStorage.getItem('caseBriefsList');
      if (raw) this.savedBriefs = JSON.parse(raw);
    },

    saveToList(newBrief) {
      const list = JSON.parse(localStorage.getItem('caseBriefsList') || '[]');
      const existing = list.find(b => b.caseName === newBrief.caseName);
      if (existing) Object.assign(existing, newBrief);
      else list.push(newBrief);
      localStorage.setItem('caseBriefsList', JSON.stringify(list));
      this.loadAllBriefs();
    },

    onEsc(e) {
      if (e.key === 'Escape') this.closeModal();
    },

    storageKey() {
      return 'home.newCaseBriefDraft';
    },

    loadDraft() {
      try {
        const raw = localStorage.getItem(this.storageKey());
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          this.form = { ...this.form, ...parsed };
        }
      } catch (e) { }
    },

    saveDraft() {
      try {
        localStorage.setItem(this.storageKey(), JSON.stringify(this.form));
      } catch (e) { }
    },

    generateBrief() {
      if (this.saving) return;
      this.saving = true;
      setTimeout(() => {
        this.saveDraft();
        this.saveToList(this.form); // ✅ save to global list
        this.saving = false;
        this.success = true;
        setTimeout(() => {
          this.closeModal();
        }, 900);
      }, 700);
    },

    editBrief(brief) {
      this.form = { ...brief };
      this.openModal();
    },

    deleteBrief(name) {
      let list = JSON.parse(localStorage.getItem('caseBriefsList') || '[]');
      list = list.filter(b => b.caseName !== name);
      localStorage.setItem('caseBriefsList', JSON.stringify(list));
      this.loadAllBriefs();
    },

    // ✅ Add export function here
    exportBrief(brief) {
      const content = `
        <h2>${brief.caseName}</h2>
        <p><strong>Citations:</strong> ${brief.citations || 'N/A'}</p>
        <p><strong>Key Issues:</strong></p>
        <p>${brief.keyIssues || 'Not provided.'}</p>
        <p><strong>Holding:</strong></p>
        <p>${brief.holding || 'Not provided.'}</p>
      `;

      const blob = new Blob([content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${brief.caseName.replace(/\s+/g, '_')}.html`;
      a.click();
      URL.revokeObjectURL(url);
    }, 
    openLLMChat(prompt) {
    // Push using route name, passing selected action as query
    this.$router.push({
      name: 'LLMChat',
      query: { action: prompt }
    });
  }
  },

  mounted() {
    this.loadDraft();
    this.loadAllBriefs();
  },
};
</script>


<style scoped>

 html, body {
   margin: 0;
   padding: 0;
   overflow-x: hidden; /* ✅ removes horizontal scrollbar */
   background: transparent; /* use global court.png background */
   font-family: 'Inter', 'Roboto', sans-serif;
   color: #f8fafc;
   scroll-behavior: smooth;
 }
form {
  align-items: center;
}

.form-control {
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 0.95rem;
  padding: 0.65rem 1rem;
}
.btn {
  border-radius: 8px;
  transition: all 0.25s ease;
}
.btn:hover {
  transform: translateY(-2px);
}
.btn-outline-light {
  border-radius: 8px;
  padding: 0.65rem 1.2rem;
  font-weight: 600;
}

.search-result {
  border-left: 4px solid #bfa76a;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.card-glass ul li::before {
  content: "🕓";
  margin-right: 0.6rem;
  opacity: 0.6;
}

/* Add the futuristic styles with glowing effects */
 .home-hero-container {
   width: 100%;
   min-height: 100vh;
   overflow-x: hidden;
   background: transparent; /* show court.png */
 }

.hero-section {
  padding: 90px 0 70px;
  background: rgba(0, 0, 0, 0.25);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-inner {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* === FLOATING ORBS === */
.orb {
  position: absolute;
  border-radius: 50%;
  opacity: 0.35;
  animation: orbAnimation 14s infinite ease-in-out;
}

.orb-1 {
  top: -50px; left: 18%;
  width: 120px; height: 120px;
  background: rgba(191, 167, 106, 0.18);
}
.orb-2 {
  bottom: 10%; right: 10%;
  width: 150px; height: 150px;
  background: rgba(191, 167, 106, 0.14);
}

.orb-3 {
  bottom: 25%; left: 10%;
  width: 90px; height: 90px;
  background: rgba(191, 167, 106, 0.12);
}
@keyframes orbAnimation {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-25px) rotate(180deg); }
}

.hero-text {
  color: white;
  text-align: center;
  z-index: 3;
}

.hero-title { 
  font-size: 2.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  text-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
}

.hero-subtitle {
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.75);
  margin: 15px 0 25px;
}


.hero-btn {
  padding: 12px 28px;
  background: linear-gradient(90deg, #bfa76a, #e0c57a);
  border: none;
  border-radius: 8px;
  color: #111;
  font-weight: 600;
  font-size: 1.05rem;
  transition: all 0.25s ease;
}

.hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(191, 167, 106, 0.3);
}

.card-glass {
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
}

.card-glass:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
}
.feature-card {
  text-align: center;
  border-radius: 12px;
  padding: 1.2rem;
  background: rgba(255, 255, 255, 0.04);
  transition: all 0.3s ease;
}

.feature-card:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-4px);
}

.feature-icon {
  font-size: 2.4rem;
  margin-bottom: 0.5rem;
  color: #bfa76a;
}

.text-muted {
  color: rgba(255, 255, 255, 0.6);
}

.fade-in {
  animation: fadeIn 1.1s ease;
}

@keyframes fadeInAnimation {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.counter {
  font-weight: 700;
  color: var(--accent);
}

.btn-sm.text-start {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 6px;
  transition: background 0.2s ease;
}

.btn-sm.text-start:hover {
  background: rgba(191, 167, 106, 0.12);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(191, 167, 106, 0.16);
}

.feature-icon {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  color: var(--accent);
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
}

.latest-judgment {
  transition: all 0.2s ease;
}

.latest-judgment:hover strong {
  text-decoration: underline;
  color: var(--accent);
}
.container-fluid {
  max-width: 1200px;
  margin: 0 auto;
  overflow-x: hidden; /* ✅ no side scroll */
}
.cards-section {
  padding: 3rem 2rem;
  background: rgba(255, 255, 255, 0.02);
}
.card-glass {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(14px);
  border-radius: 14px;
  padding: 1.8rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
}

/* === MODAL STYLES === */
/* === MODAL === */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-box {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  color: #f1f5f9;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.3);
  animation: modalPop 350ms ease;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.modal-body {
  margin-top: 1rem;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

/* === ANIMATIONS === */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-fade-enter-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.scale-fade-enter-from {
  transform: scale(0.9);
  opacity: 0;
}

.scale-fade-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.scale-fade-leave-to {
  transform: scale(0.9);
  opacity: 0;
}

@keyframes modalPop {
  0% {
    transform: translateY(8px) scale(0.98);
    opacity: 0;
  }

  60% {
    transform: translateY(0) scale(1.02);
    opacity: 1;
  }

  100% {
    transform: translateY(0) scale(1);
  }
}

.btn-generate {
  position: relative;
  min-width: 150px;
}

.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-top-color: #fff;
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.success-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(17, 24, 39, 0.35);
  backdrop-filter: blur(2px);
  border-radius: 14px;
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

.checkmark {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 4px #22c55e;
  position: relative;
  transform: scale(0.8);
  animation: scaleIn 0.35s ease forwards;
}

@keyframes scaleIn {
  from {
    transform: scale(0.6);
    opacity: 0.6;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

.checkmark_stem {
  position: absolute;
  width: 3px;
  height: 20px;
  background: #22c55e;
  left: 22px;
  top: 16px;
  transform: rotate(45deg);
  border-radius: 2px;
}

.checkmark_kick {
  position: absolute;
  width: 3px;
  height: 12px;
  background: #22c55e;
  left: 34px;
  top: 28px;
  transform: rotate(-45deg);
  border-radius: 2px;
}

.success-text {
  margin-left: 12px;
  color: #c7ffd9;
  font-weight: 700;
  animation: slideUp 0.35s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(6px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-open {
  overflow: hidden;
}

.modal-backdrop {
  z-index: 2000 !important;
}

.modal-box {
  position: relative;
  z-index: 2100 !important;
}
@media (max-width: 992px) {
  .hero-title {
    font-size: 2.2rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
  .cards-section {
    padding: 2rem 1rem;
  }
  .card-glass {
    padding: 1.25rem;
  }
}
</style>
