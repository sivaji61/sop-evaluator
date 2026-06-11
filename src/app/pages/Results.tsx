import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import {
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Download,
  Share2,
  ArrowLeft,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  FileText
} from 'lucide-react';
import { toast } from 'sonner';
import * as Progress from '@radix-ui/react-progress';

export function Results() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showRewritten, setShowRewritten] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const evaluationData = {
    id: id || '1',
    university: 'MIT',
    course: 'Computer Science',
    date: '2024-05-14',
    overallScore: 87,
    scores: {
      grammar: 92,
      clarity: 85,
      structure: 88,
      motivation: 82,
      careerGoals: 86,
      academicFit: 90
    },
    strengths: [
      'Strong academic background presentation with specific achievements and research experience',
      'Clear articulation of career goals and how the program aligns with your aspirations',
      'Excellent use of technical terminology and industry-relevant concepts',
      'Well-structured paragraphs with smooth transitions between ideas'
    ],
    weaknesses: [
      'Some sentences are overly complex and could be simplified for better readability',
      'The connection between your past experiences and future goals could be more explicit',
      'Opening paragraph could be more engaging and hook the reader immediately',
      'Limited discussion of what unique perspectives you bring to the program'
    ],
    suggestions: [
      'Start with a compelling hook that immediately captures attention',
      'Use more active voice to make your statements more impactful',
      'Add specific examples of how you\'ll contribute to the university community',
      'Strengthen the conclusion with a memorable closing statement',
      'Review for redundant phrases and tighten the overall structure'
    ],
    originalSOP: 'I am writing to express my strong interest in pursuing a Master\'s degree in Computer Science at MIT. Throughout my undergraduate studies in Computer Science at University of California, I have developed a deep passion for artificial intelligence and machine learning...',
    rewrittenSOP: 'My fascination with artificial intelligence began when I developed a deep learning model that could predict stock market trends with 85% accuracy during my sophomore year. This experience ignited my passion for machine learning and set me on a path toward pursuing graduate studies at MIT, where cutting-edge research meets real-world applications...'
  };

  const handleDownload = () => {
    toast.success('Report downloaded successfully!');
  };

  const handleShare = () => {
    toast.success('Share link copied to clipboard!');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6">
            <Link
              to="/history"
              className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to History
            </Link>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Evaluation Results
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {evaluationData.university} - {evaluationData.course}
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 relative">
                    <span className="text-4xl font-bold text-white">{evaluationData.overallScore}%</span>
                    <div className="absolute -top-2 -right-2">
                      <Sparkles className="h-8 w-8 text-yellow-400" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Overall Score
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your SOP shows strong potential with room for refinement
                  </p>
                </div>

                <div className="space-y-4">
                  {Object.entries(evaluationData.scores).map(([category, score]) => (
                    <div key={category}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                          {category.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                          {score}%
                        </span>
                      </div>
                      <Progress.Root
                        value={score}
                        max={100}
                        className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                      >
                        <Progress.Indicator
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500"
                          style={{ width: `${score}%` }}
                        />
                      </Progress.Root>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-4">
                  <ThumbsUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {evaluationData.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-4">
                  <ThumbsDown className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Areas for Improvement</h3>
                </div>
                <ul className="space-y-3">
                  {evaluationData.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Suggestions</h3>
                </div>
                <ul className="space-y-3">
                  {evaluationData.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg p-6 text-white sticky top-20">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-6 w-6" />
                  <h3 className="text-xl font-semibold">AI Rewritten SOP</h3>
                </div>
                <p className="text-white/90 mb-4 text-sm">
                  Get an improved version of your SOP based on AI suggestions
                </p>
                <button
                  onClick={() => setShowRewritten(!showRewritten)}
                  className="w-full bg-white text-purple-600 py-3 px-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  {showRewritten ? 'Hide' : 'View'} Improved Version
                </button>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    to="/upload"
                    className="block w-full text-center bg-indigo-600 text-white py-2.5 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Evaluate Another SOP
                  </Link>
                  <button
                    onClick={handleDownload}
                    className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Download PDF Report
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div className="text-sm text-blue-800 dark:text-blue-300">
                    <p className="font-medium mb-1">Evaluation Details</p>
                    <p className="text-blue-700 dark:text-blue-400">
                      Date: {evaluationData.date}
                    </p>
                    <p className="text-blue-700 dark:text-blue-400">
                      ID: #{evaluationData.id}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {showRewritten && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Original vs Improved SOP
                </h3>
                <button
                  onClick={() => setShowRewritten(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Close
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Original</h4>
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 h-96 overflow-y-auto border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {evaluationData.originalSOP}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-2" />
                    AI Improved
                  </h4>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 h-96 overflow-y-auto border border-purple-200 dark:border-purple-800">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {evaluationData.rewrittenSOP}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
