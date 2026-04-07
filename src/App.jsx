import React, { useState, useEffect, useMemo } from 'react';
import leetcodeData from './data.json';

export default function LeetcodeTracker() {
  const [questions, setQuestions] = useState(leetcodeData);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");

  // Dynamically extract unique topics and tags for the dropdowns
  const uniqueTopics = useMemo(() => ["All", ...new Set(questions.map(q => q.topic))], [questions]);
  const uniqueTags = useMemo(() => ["All", ...new Set(questions.flatMap(q => q.personalTags))], [questions]);

  // Filtering logic
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch = 
        q.title.toLowerCase().includes(search.toLowerCase()) || 
        q.topic.toLowerCase().includes(search.toLowerCase()) ||
        q.personalTags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
      
      const matchesDifficulty = difficultyFilter === "All" || q.difficulty === difficultyFilter;
      const matchesTopic = topicFilter === "All" || q.topic === topicFilter;
      const matchesTag = tagFilter === "All" || q.personalTags.includes(tagFilter);

      return matchesSearch && matchesDifficulty && matchesTopic && matchesTag;
    });
  }, [questions, search, difficultyFilter, topicFilter, tagFilter]);

  const getDifficultyColor = (diff) => {
    switch(diff) {
      case 'Easy': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Hard': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 border-b border-gray-800 pb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight">Leetcode 150 Master Tracker</h1>
          <p className="text-gray-400 mt-2">Filter, search, and review your problem-solving patterns.</p>
        </header>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by title, topic, or tag..."
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
          <select 
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
            value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select 
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
            value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}
          >
            {uniqueTopics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
          </select>

          <select 
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
            value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}
          >
            {uniqueTags.map(tag => <option key={tag} value={tag}>{tag === 'All' ? 'All Tags' : tag}</option>)}
          </select>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900/50 shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-900 border-b border-gray-800 text-sm uppercase tracking-wider text-gray-400">
                <th className="p-4 font-medium">#</th>
                <th className="p-4 font-medium">Title</th>
                <th className="p-4 font-medium">Difficulty</th>
                <th className="p-4 font-medium">Topic</th>
                <th className="p-4 font-medium">Tags</th>
                <th className="p-4 font-medium text-right">Resources</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredQuestions.map((q) => (
                <tr key={q.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="p-4 text-gray-500">{q.id}</td>
                  <td className="p-4 font-medium text-gray-200">{q.title}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs border ${getDifficultyColor(q.difficulty)}`}>
                      {q.difficulty}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">{q.topic}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {q.personalTags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-gray-800 text-gray-400 text-xs border border-gray-700">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-3">
                    {q.solutionLink ? (
                      <a href={q.solutionLink} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 text-sm" title="My Solution">Code</a>
                    ) : <span className="text-gray-700 text-sm">Code</span>}
                    
                    {q.youtubeLink ? (
                      <a href={q.youtubeLink} target="_blank" rel="noreferrer" className="text-red-400 hover:text-red-300 text-sm" title="Video Reference">Video</a>
                    ) : <span className="text-gray-700 text-sm">Video</span>}
                    
                    {q.summaryLink ? (
                      <a href={q.summaryLink} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 text-sm" title="My Notes">Notes</a>
                    ) : <span className="text-gray-700 text-sm">Notes</span>}
                  </td>
                </tr>
              ))}
              {filteredQuestions.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No questions found matching your filters. Time to solve some more!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
      </div>
    </div>
  );
}
