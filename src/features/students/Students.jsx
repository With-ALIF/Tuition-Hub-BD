import React, { useState, useMemo } from "react";
import { Users, Archive, Search } from "lucide-react";
import { useStudents } from "@/src/features/students/hooks/useStudents";
import { filterStudents } from "./utils/filterStudents";
import { StudentsHeader } from "./components/StudentsHeader";
import { StudentsTable } from "./components/StudentsTable";
import { AddStudentModal } from "./components/AddStudentModal";
import { EditStudentModal } from "./components/EditStudentModal";
import { DeleteModal } from "./components/DeleteModal";
import { cn } from "@/src/lib/utils";

export const Students = () => {
  const { students, loading, addStudent, updateStudent, deleteStudent } = useStudents();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("active");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const activeCount = useMemo(
    () => students.filter((s) => s.status !== "finished").length,
    [students]
  );
  const previousCount = useMemo(
    () => students.filter((s) => s.status === "finished").length,
    [students]
  );

  const filteredStudents = useMemo(() => {
    const listByTab = students.filter((s) =>
      activeTab === "previous" ? s.status === "finished" : s.status !== "finished"
    );
    return filterStudents(listByTab, search);
  }, [students, search, activeTab]);

  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setStudentToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (studentToDelete) {
      await deleteStudent(studentToDelete);
      setIsDeleteModalOpen(false);
      setStudentToDelete(null);
    }
  };

  if (loading && students.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <StudentsHeader onAddClick={() => setIsAddModalOpen(true)} />

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="grid grid-cols-2 w-full lg:w-auto bg-slate-100 p-1 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("active")}
            className={cn(
              "inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              activeTab === "active"
                ? "bg-white text-indigo-600 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Active</span>
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-[11px] font-bold",
                activeTab === "active"
                  ? "bg-indigo-50 text-indigo-600"
                  : "bg-slate-200/70 text-slate-600"
              )}
            >
              {activeCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("previous")}
            className={cn(
              "inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              activeTab === "previous"
                ? "bg-white text-indigo-600 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Archive className="w-3.5 h-3.5" />
            <span>Previous</span>
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-[11px] font-bold",
                activeTab === "previous"
                  ? "bg-indigo-50 text-indigo-600"
                  : "bg-slate-200/70 text-slate-600"
              )}
            >
              {previousCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 flex-1 lg:max-w-md lg:justify-end">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or class..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <StudentsTable
        students={filteredStudents}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={addStudent}
      />

      <EditStudentModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={updateStudent}
        student={selectedStudent}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};
