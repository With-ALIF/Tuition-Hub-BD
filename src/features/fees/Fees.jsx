import React from "react";
import { useFees } from "@/src/features/fees/hooks/useFees";
import { FeesHeader } from "./components/FeesHeader";
import { FeesTable } from "./components/FeesTable";
import { SummaryCard } from "./components/SummaryCard";
import { PaymentModal } from "./components/PaymentModal";
export const Fees = () => {
    const { fees, students, activeTab, setActiveTab, activeCount, archivedCount, isModalOpen, setIsModalOpen, loading, newPayment, setNewPayment, handleMarkAsPaid, handleMarkAsUnpaid, handleDownloadPDF, handleAddPayment, handleEditFee, handleDeleteFee, sortConfig, requestSort, searchTerm, setSearchTerm, editingFeeId } = useFees();
    if (loading)
        return (<div className="space-y-4 animate-pulse">
        <div className="h-14 bg-slate-200/70 rounded-2xl w-full"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[1, 2].map((i) => (<div key={i} className="h-24 bg-slate-200/70 rounded-2xl"/>))}
        </div>
        <div className="h-14 bg-slate-200/70 rounded-2xl w-full"/>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (<div key={i} className="h-52 bg-slate-200/70 rounded-2xl"/>))}
        </div>
      </div>);
    return (<div className="space-y-5 pb-10">
      <FeesHeader onRecordPayment={() => setIsModalOpen(true)}/>

      <SummaryCard fees={fees}/>

      <FeesTable fees={fees} activeTab={activeTab} onTabChange={setActiveTab} activeCount={activeCount} archivedCount={archivedCount} onDownloadPDF={handleDownloadPDF} onMarkAsPaid={handleMarkAsPaid} onMarkAsUnpaid={handleMarkAsUnpaid} onEditFee={handleEditFee} onDeleteFee={handleDeleteFee} onSort={requestSort} sortConfig={sortConfig} searchTerm={searchTerm} onSearchChange={setSearchTerm}/>

      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} students={students} newPayment={newPayment} setNewPayment={setNewPayment} onSubmit={handleAddPayment} isEditing={!!editingFeeId}/>
    </div>);
};
export default Fees;
