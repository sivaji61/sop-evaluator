import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import {
  History as HistoryIcon,
  Search,
  Filter,
  Download,
  Trash2,
  Eye,
  Calendar,
  GraduationCap,
  TrendingUp,
  ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';

export function History() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBy, setFilterBy] = useState<'all' | 'excellent' | 'good' | 'average'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const evaluations = [
    {
      id: '1',
      university: 'MIT',
      course: 'Computer Science',
      date: '2024-05-14',
      score: 87,
      status: 'completed',
      category: 'good'
    },
    {
      id: '2',
      university: 'Stanford University',
      course: 'Data Science',
      date: '2024-05-10',
      score: 92,
      status: 'completed',
      category: 'excellent'
    },
    {
      id: '3',
      university: 'Harvard University',
      course: 'Business Analytics',
      date: '2024-05-08',
      score: 78,
      status: 'completed',
      category: 'good'
    },
    {
      id: '4',
      university: 'Oxford University',
      course: 'Artificial Intelligence',
      date: '2024-05-05',
      score: 95,
      status: 'completed',
      category: 'excellent'
    },
    {
      id: '5',
      university: 'Cambridge University',
      course: 'Software Engineering',
      date: '2024-05-01',
      score: 82,
      status: 'completed',
      category: 'good'
    },
    {
      id: '6',
      university: 'UC Berkeley',
      course: 'Machine Learning',
      date: '2024-04-28',
      score: 88,
      status: 'completed',
      category: 'good'
    },
    {
      id: '7',
      university: 'Yale University',
      course: 'Information Technology',
      date: '2024-04-25',
      score: 75,
      status: 'completed',
      category: 'average'
    },
    {
      id: '8',
      university: 'Princeton University',
      course: 'Computer Engineering',
      date: '2024-04-20',
      score: 90,
      status: 'completed',
      category: 'excellent'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 80) return 'text-blue-600 dark:text-blue-400';
    if (score >= 70) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900';
    if (score >= 80) return 'bg-blue-100 dark:bg-blue-900';
    if (score >= 70) return 'bg-yellow-100 dark:bg-yellow-900';
    return 'bg-orange-100 dark:bg-orange-900';
  };

  const filteredEvaluations = evaluations
    .filter(evaluation => {
      const matchesSearch =
        evaluation.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evaluation.course.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterBy === 'all' || evaluation.category === filterBy;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return b.score - a.score;
    });

  const handleDelete = (id: string, university: string) => {
    toast.success(`Deleted evaluation for ${university}`);
  };

  const handleDownload = (id: string, university: string) => {
    toast.success(`Downloaded report for ${university}`);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                <HistoryIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Evaluation History
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  View and manage all your SOP evaluations
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by university or course..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex space-x-3">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value as any)}
                    className="pl-9 pr-8 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                  >
                    <option value="all">All Scores</option>
                    <option value="excellent">Excellent (90+)</option>
                    <option value="good">Good (80-89)</option>
                    <option value="average">Average (&lt;80)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>

                <div className="relative">
                  <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="pl-9 pr-8 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="score">Sort by Score</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {filteredEvaluations.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center border border-gray-200 dark:border-gray-700">
              <HistoryIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No evaluations found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {searchQuery || filterBy !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Start by uploading your first SOP'}
              </p>
              <Link
                to="/upload"
                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Upload SOP
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredEvaluations.map((evaluation, index) => (
                <motion.div
                  key={evaluation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {evaluation.university}
                          </h3>
                          <span className={`px-3 py-1 ${getScoreBgColor(evaluation.score)} ${getScoreColor(evaluation.score)} text-sm font-semibold rounded-full`}>
                            {evaluation.score}%
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {evaluation.course}
                        </p>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(evaluation.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 ml-4">
                        <Link
                          to={`/results/${evaluation.id}`}
                          className="flex items-center space-x-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View</span>
                        </Link>
                        <button
                          onClick={() => handleDownload(evaluation.id, evaluation.university)}
                          className="flex items-center space-x-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download</span>
                        </button>
                        <button
                          onClick={() => handleDelete(evaluation.id, evaluation.university)}
                          className="flex items-center space-x-1 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors text-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredEvaluations.length} of {evaluations.length} evaluations
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
