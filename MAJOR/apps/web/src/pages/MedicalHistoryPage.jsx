import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useHealthContext } from '@/contexts/MediBotContextProvider.jsx';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { History, Plus, Edit, Trash2, FileText } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import MedicalHistoryForm from '@/components/MedicalHistoryForm.jsx';
import { toast } from 'sonner';

const MedicalHistoryPage = () => {
  const { currentUser } = useAuth();
  const { updateContext } = useHealthContext();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const result = await pb.collection('medical_history').getList(1, 50, {
        filter: `user_id="${currentUser.id}"`,
        sort: '-date',
        $autoCancel: false
      });
      setRecords(result.items);
      
      // Update global context so chatbot is aware of medical history changes
      updateContext({ medicalHistory: result.items });
    } catch (error) {
      console.error('Error fetching records:', error);
      toast.error('Failed to load medical history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [currentUser]);

  const handleAddNew = () => {
    setEditingRecord(null);
    setFormOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setFormOpen(true);
  };

  const handleDeleteClick = (record) => {
    setRecordToDelete(record);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!recordToDelete) return;

    try {
      await pb.collection('medical_history').delete(recordToDelete.id, { $autoCancel: false });
      toast.success('Record deleted successfully');
      fetchRecords(); // Will also update context
    } catch (error) {
      console.error('Error deleting record:', error);
      toast.error('Failed to delete record');
    } finally {
      setDeleteDialogOpen(false);
      setRecordToDelete(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <>
      <Helmet>
        <title>Medical history - HealthX</title>
        <meta name="description" content="View and manage your medical history records" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />

        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <History className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900" style={{letterSpacing: '-0.02em'}}>
                      Medical history
                    </h1>
                    <p className="text-gray-600">Track your medical records and treatments</p>
                  </div>
                </div>
                <Button onClick={handleAddNew} className="bg-primary hover:bg-primary/90 gap-2">
                  <Plus className="w-4 h-4" />
                  Add record
                </Button>
              </div>
            </motion.div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-lg text-gray-600">Loading records...</p>
                </div>
              </div>
            ) : records.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl p-12 shadow-md text-center"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No medical records yet</h3>
                <p className="text-gray-600 mb-6">Start tracking your medical history by adding your first record</p>
                <Button onClick={handleAddNew} className="bg-primary hover:bg-primary/90 gap-2">
                  <Plus className="w-4 h-4" />
                  Add your first record
                </Button>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {records.map((record, index) => (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-sm font-medium text-gray-500">{formatDate(record.date)}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full" />
                          <h3 className="text-lg font-semibold text-gray-900">{record.condition}</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          {record.medication && (
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Medication</p>
                              <p className="text-sm text-gray-700">{record.medication}</p>
                            </div>
                          )}
                          {record.doctor && (
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Doctor</p>
                              <p className="text-sm text-gray-700">{record.doctor}</p>
                            </div>
                          )}
                        </div>

                        {record.notes && (
                          <div className="p-3 bg-lighter-bg rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Notes</p>
                            <p className="text-sm text-gray-700">{record.notes}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          onClick={() => handleEdit(record)}
                          variant="outline"
                          size="sm"
                          className="gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteClick(record)}
                          variant="outline"
                          size="sm"
                          className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>

        <Footer />

        <MedicalHistoryForm
          open={formOpen}
          onOpenChange={setFormOpen}
          record={editingRecord}
          onSuccess={() => {
            fetchRecords();
            toast.success('MediBot context updated with new medical history.');
          }}
        />

        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete medical record</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this record? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-700">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
};

export default MedicalHistoryPage;