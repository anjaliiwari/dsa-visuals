import React, { useState } from 'react';
import { Search, BookOpen, Trophy, Target, TrendingUp, ChevronRight, Code, Eye, Zap, Filter, Check, Terminal } from 'lucide-react';

// This would be fetched from your database/API in production
const PROBLEMS_DATA = [
  {
    id: 1,
    title: "Search in Rotated Sorted Array",
    difficulty: "medium",
    category: "Binary Search",
    completed: true,
    tags: ["Array", "Binary Search"],
    description: "Find target in rotated sorted array using binary search",
    leetcodeNum: 33
  },
  {
    id: 2,
    title: "Two Sum",
    difficulty: "easy",
    category: "Array",
    completed: false,
    tags: ["Array", "Hash Table"],
    description: "Find two numbers that add up to target",
    leetcodeNum: 1
  },
];

const DSALearningPlatform = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = {
    totalProblems: 75,
    completed: 1,
    inProgress: 1,
    streak: 3
  };

  const categories = ['all', 'Array', 'Binary Search', 'Dynamic Programming', 'Tree', 'Graph', 'String'];
  const difficulties = ['all', 'easy', 'medium', 'hard'];

  const filteredProblems = PROBLEMS_DATA.filter(problem => {
    const matchesDifficulty = selectedDifficulty === 'all' || problem.difficulty === selectedDifficulty;
    const matchesCategory = selectedCategory === 'all' || problem.category === selectedCategory;
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          problem.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesCategory && matchesSearch;
  });

  const DifficultyBadge = ({ difficulty }) => {
    const colors = {
      easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      hard: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
    };
    return (
      <span className={`px-3 py-1 rounded text-xs font-mono font-bold border ${colors[difficulty]}`}>
        {difficulty.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-100">
      {/* Header */}
      <header className="bg-[#161b22] border-b border-[#30363d] sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Terminal className="text-white" size={22} />
              </div>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <span className="text-cyan-400">&lt;</span>
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">DSA.Visuals</span>
                  <span className="text-cyan-400">/&gt;</span>
                </h1>
                <p className="text-xs text-gray-500 font-mono"># master_patterns_not_problems</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-lg">
                <Zap className="text-cyan-400" size={18} />
                <span className="text-sm font-bold text-cyan-400">{stats.streak} day streak 🔥</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#161b22] to-[#0d1117] rounded-xl p-8 md:p-12 mb-8 border border-[#30363d] relative overflow-hidden">
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(#30363d 1px, transparent 1px), linear-gradient(90deg, #30363d 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>

          {/* Floating code snippets animation */}
          <div className="absolute top-10 right-10 text-cyan-500/20 font-mono text-xs animate-pulse">
            {'{ algorithm: "binary_search" }'}
          </div>
          <div className="absolute bottom-20 right-32 text-blue-500/20 font-mono text-xs animate-pulse" style={{ animationDelay: '1s' }}>
            {'O(log n)'}
          </div>
          <div className="absolute top-32 right-20 text-emerald-500/20 font-mono text-xs animate-pulse" style={{ animationDelay: '2s' }}>
            {'[1,2,3,4,5]'}
          </div>
          
          {/* Terminal-style decorative lines */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-[#21262d] border-b border-[#30363d] flex items-center px-4 gap-2 z-10">
            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-xs text-gray-500 ml-2 font-mono">~/dsa-visuals</span>
          </div>
          
          <div className="mt-8 max-w-3xl relative z-10">
            {/* Typing animation effect */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-cyan-400 font-mono text-sm animate-pulse">$</span>
              <span className="text-gray-400 font-mono text-sm">learn_dsa --visually --interactive</span>
              <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-1"></span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white leading-tight">
              Visualize. Understand. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
                Never Forget.
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-6 font-light leading-relaxed">
              75 handpicked problems with <span className="text-cyan-400 font-semibold">interactive visualizations</span>. 
              Built for engineers who think in code.
            </p>

            {/* Animated tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400 text-xs font-mono">
                #visual_learning
              </span>
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-blue-400 text-xs font-mono">
                #pattern_recognition
              </span>
              <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded text-purple-400 text-xs font-mono">
                #senior_engineer
              </span>
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-emerald-400 text-xs font-mono">
                #FAANG_ready
              </span>
            </div>

            {/* Stats cards with hover effects */}
            <div className="flex flex-wrap gap-4">
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg px-6 py-3 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all transform hover:-translate-y-1">
                <div className="text-3xl font-bold text-cyan-400 font-mono">
                  {stats.completed}<span className="text-gray-600">/{stats.totalProblems}</span>
                </div>
                <div className="text-sm text-gray-500 font-mono">solved</div>
              </div>
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg px-6 py-3 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 transition-all transform hover:-translate-y-1">
                <div className="text-3xl font-bold text-amber-400 font-mono">{stats.inProgress}</div>
                <div className="text-sm text-gray-500 font-mono">in_progress</div>
              </div>
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg px-6 py-3 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all transform hover:-translate-y-1">
                <div className="text-3xl font-bold text-blue-400 font-mono">{stats.totalProblems - stats.completed}</div>
                <div className="text-sm text-gray-500 font-mono">remaining</div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transform hover:-translate-y-1 inline-flex items-center gap-2">
                <Code size={20} />
                <span>Start Learning Now</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                <input
                  type="text"
                  placeholder="search problems..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0d1117] border border-[#30363d] rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-gray-100 placeholder-gray-600 font-mono text-sm"
                />
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2">
              {difficulties.map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                    selectedDifficulty === diff
                      ? 'bg-cyan-500 text-[#0d1117] shadow-lg shadow-cyan-500/30'
                      : 'bg-[#21262d] text-gray-400 hover:bg-[#30363d] border border-[#30363d]'
                  }`}
                >
                  {diff === 'all' ? 'all' : diff}
                </button>
              ))}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            <Filter size={18} className="text-gray-600 mt-2" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50'
                    : 'bg-[#21262d] text-gray-500 hover:bg-[#30363d] border border-[#30363d]'
                }`}
              >
                {cat === 'all' ? 'all_categories' : cat.toLowerCase().replace(' ', '_')}
              </button>
            ))}
          </div>
        </div>

        {/* Problems List */}
        <div className="space-y-4">
          {filteredProblems.length === 0 ? (
            <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-12 text-center">
              <p className="text-gray-500 text-lg font-mono">// no problems found. try different filters</p>
            </div>
          ) : (
            filteredProblems.map((problem) => (
              <div
                key={problem.id}
                className="bg-[#161b22] border border-[#30363d] rounded-xl hover:border-cyan-500/50 transition-all cursor-pointer group overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-8 h-8 rounded flex items-center justify-center font-mono text-xs font-bold ${
                          problem.completed 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-[#21262d] text-gray-600 border border-[#30363d]'
                        }`}>
                          {problem.completed ? '✓' : `#${problem.id}`}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors font-mono">
                            {problem.title}
                          </h3>
                          <p className="text-sm text-gray-600 font-mono">LC #{problem.leetcodeNum}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-400 mb-4 text-sm">{problem.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3">
                        <DifficultyBadge difficulty={problem.difficulty} />
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded text-xs font-mono font-semibold border border-blue-500/30">
                          {problem.category.toLowerCase().replace(' ', '_')}
                        </span>
                        {problem.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-[#21262d] text-gray-500 rounded text-xs font-mono border border-[#30363d]">
                            {tag.toLowerCase()}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button className="px-4 py-2 bg-cyan-500 text-[#0d1117] rounded-lg hover:bg-cyan-400 transition-colors flex items-center gap-2 shadow-lg shadow-cyan-500/20 font-bold text-sm">
                        <Eye size={18} />
                        <span>Visualize</span>
                      </button>
                      <button className="px-4 py-2 bg-[#21262d] text-gray-400 rounded-lg hover:bg-[#30363d] transition-colors flex items-center gap-2 border border-[#30363d] font-mono text-sm">
                        <BookOpen size={18} />
                        <span>Learn</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Progress Bar for completed problems */}
                {problem.completed && (
                  <div className="h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl p-8 text-white text-center shadow-2xl shadow-cyan-500/10 border border-cyan-500/20">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Code className="text-cyan-200" size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-3 font-mono">Ready to level up?</h3>
          <p className="text-cyan-100 mb-6 max-w-2xl mx-auto text-sm">
            Each problem comes with interactive visualizations, pattern breakdowns, and production-ready code. 
            Learn the pattern once. Apply it everywhere.
          </p>
          <button className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all inline-flex items-center gap-2 font-mono">
            <span>$ start_learning</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0d1117] border-t border-[#30363d] mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2 text-gray-500 font-mono text-sm">// Built with ❤️ for senior+ engineers</p>
          <p className="text-xs text-gray-600 font-mono">Open source • MIT License • Contribute on GitHub</p>
        </div>
      </footer>
    </div>
  );
};

export default DSALearningPlatform;