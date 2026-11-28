import { useState, useEffect } from 'react'
import { Code, Plus, Edit, Trash2, X } from 'lucide-react'

import { getTechnologies, createTechnology, updateTechnology, deleteTechnology } from '../../services/technologiesService'
import TechnologyForm from '../../components/dashboard/TechnologyForm'
import { useTheme } from '../../contexts/ThemeContext'

function Technologies() {
  const [technologies, setTechnologies] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTechnology, setEditingTechnology] = useState(null)
  const [formLoading, setFormLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [techToDelete, setTechToDelete] = useState(null)
  const { isDarkMode } = useTheme()

  useEffect(() => {
    loadTechnologies()
  }, [])

  const loadTechnologies = async () => {
    setLoading(true)
    setError(null)
    const { data, error: fetchError } = await getTechnologies()
    if (fetchError) {
      setError('Failed to load technologies')
      console.error(fetchError)
    } else {
      setTechnologies(data || [])
    }
    setLoading(false)
  }

  const handleCreate = () => {
    setEditingTechnology(null)
    setShowForm(true)
    setError(null)
  }

  const handleEdit = (technology) => {
    setEditingTechnology(technology)
    setShowForm(true)
    setError(null)
  }

  const handleDeleteClick = (technology) => {
    setTechToDelete(technology)
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = async () => {
    if (!techToDelete) return

    setError(null)
    const { success, error: deleteError } = await deleteTechnology(techToDelete.id)
    if (deleteError) {
      setError('Failed to delete technology')
      console.error(deleteError)
    } else {
      await loadTechnologies()
    }
    setShowDeleteConfirm(false)
    setTechToDelete(null)
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
    setTechToDelete(null)
  }

  const handleSave = async (formData, imageFile) => {
    setFormLoading(true)
    setError(null)

    try {
      if (editingTechnology) {
        // Update existing technology
        const { data, error: updateError } = await updateTechnology(
          editingTechnology.id,
          formData,
          imageFile,
          true // delete old image
        )
        if (updateError) {
          setError('Failed to update technology')
          console.error(updateError)
        } else {
          setShowForm(false)
          setEditingTechnology(null)
          await loadTechnologies()
        }
      } else {
        // Create new technology
        const { data, error: createError } = await createTechnology(formData, imageFile)
        if (createError) {
          setError('Failed to create technology')
          console.error(createError)
        } else {
          setShowForm(false)
          await loadTechnologies()
        }
      }
    } catch (err) {
      setError('An unexpected error occurred')
      console.error(err)
    } finally {
      setFormLoading(false)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingTechnology(null)
    setError(null)
  }

  if (loading) {
    return (
      <div className={`relative min-h-full flex items-center justify-center ${isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
        <div className="text-lg">Loading technologies...</div>
      </div>
    )
  }

  return (
    <div className="relative min-h-full">

      {/* Delete Confirmation Pop-up */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCancelDelete}
          />
          <div className={`relative z-10 w-full max-w-md rounded-3xl p-6 shadow-2xl border transition-colors duration-300 ${isDarkMode
              ? 'bg-[#0d0d1a] border-red-500/30'
              : 'bg-white border-red-200'
            }`}>
            <div className="text-center">
              <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${isDarkMode ? 'bg-red-500/20' : 'bg-red-100'
                }`}>
                <Trash2 className={`h-6 w-6 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />
              </div>
              <h3 className={`mt-4 text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Delete Technology
              </h3>
              <p className={`mt-2 text-sm transition-colors duration-300 ${isDarkMode ? 'text-cyan-200' : 'text-gray-600'
                }`}>
                Are you sure you want to delete <strong>"{techToDelete?.name}"</strong>? This will remove it from all linked projects and cannot be undone.
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleCancelDelete}
                className={`cursor-target flex-1 py-2 px-4 rounded-xl border transition-all duration-300 hover:scale-105 ${isDarkMode
                    ? 'bg-gray-600/20 hover:bg-gray-600/30 text-gray-300 border-gray-500/30'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                  }`}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className={`cursor-target flex-1 py-2 px-4 rounded-xl border transition-all duration-300 hover:scale-105 ${isDarkMode
                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border-red-400/30'
                    : 'bg-red-500/20 hover:bg-red-500/30 text-red-700 border-red-400/30'
                  }`}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 sm:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <div className="cursor-target inline-flex items-center gap-4 mb-6">
                <div className={`w-12 h-0.5 bg-gradient-to-r ${isDarkMode ? 'from-cyan-400 to-violet-500' : 'from-violet-500 to-cyan-500'
                  }`}></div>
                <span className={`text-sm font-semibold tracking-widest uppercase ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'
                  }`}>
                  Tech Stack
                </span>
                <div className={`w-12 h-0.5 bg-gradient-to-r ${isDarkMode ? 'from-violet-500 to-cyan-400' : 'from-cyan-500 to-blue-500'
                  }`}></div>
              </div>
              <h1 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Technologies
              </h1>
              <p className={`text-lg ${isDarkMode ? 'text-violet-300' : 'text-gray-700'
                }`}>
                Manage your technology stack and logos
              </p>
            </div>
            {!showForm && (
              <button
                onClick={handleCreate}
                className="cursor-target flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Technology
              </button>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className={`mb-6 p-4 rounded-xl border ${isDarkMode
                ? 'bg-red-500/20 border-red-500/50 text-red-200'
                : 'bg-red-50 border-red-200 text-red-700'
              }`}>
              {error}
            </div>
          )}

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="rounded-3xl border p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-[#0d0d1a] border-white/15 text-white">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {editingTechnology ? 'Edit Technology' : 'Create New Technology'}
                  </h2>
                  <button
                    onClick={handleCancel}
                    className="p-2 rounded-xl transition-all text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <TechnologyForm
                  technology={editingTechnology}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  loading={formLoading}
                />
              </div>
            </div>
          )}

          {/* Technologies Grid */}
          {!showForm && (
            <>
              {technologies.length === 0 ? (
                <div className="text-center py-20">
                  <Code className={`w-20 h-20 mx-auto mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    No Technologies Yet
                  </h3>
                  <p className={`mb-6 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                    Get started by adding your first technology.
                  </p>
                  <button
                    onClick={handleCreate}
                    className="cursor-target inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    Add Your First Technology
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {technologies.map((tech) => (
                    <div
                      key={tech.id}
                      className={`cursor-target group relative backdrop-blur-lg rounded-3xl border p-6 transition-all duration-500 transform hover:-translate-y-2 ${isDarkMode
                          ? 'bg-white/5 border-white/10 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/10'
                          : 'bg-white/80 border-slate-200 hover:border-violet-300 hover:shadow-2xl hover:shadow-violet-500/5'
                        }`}
                    >
                      {/* Technology Image/Icon */}
                      <div className="mb-4 flex justify-center">
                        {tech.image_url ? (
                          <img
                            src={tech.image_url}
                            alt={tech.name}
                            className="w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Code className="w-10 h-10 text-white" />
                          </div>
                        )}
                      </div>

                      {/* Technology Name */}
                      <h3 className={`text-center text-lg font-bold group-hover:text-cyan-400 transition-colors mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        {tech.name}
                      </h3>

                      {/* Actions */}
                      <div className={`flex items-center justify-center gap-2 pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'
                        }`}>
                        <button
                          onClick={() => handleEdit(tech)}
                          className={`cursor-target p-2 rounded-xl border transition-all ${isDarkMode
                              ? 'bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 border-white/10'
                              : 'bg-violet-50 hover:bg-violet-100 text-violet-700 border-slate-200'
                            }`}
                          aria-label="Edit technology"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(tech)}
                          className={`cursor-target p-2 rounded-xl border transition-all ${isDarkMode
                              ? 'bg-red-600/20 hover:bg-red-600/30 text-red-300 border-red-500/30'
                              : 'bg-red-50 hover:bg-red-100 text-red-700 border-red-200'
                            }`}
                          aria-label="Delete technology"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Technologies