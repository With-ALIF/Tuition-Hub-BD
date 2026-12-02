import { supabase } from "../../../lib/supabase";
export const fetchStudents = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return [];
    const { data, error } = await supabase
        .from("tution_students")
        .select("*")
        .eq("user_id", user.id);
    if (error)
        throw error;
    return data;
};
export const fetchFees = async (studentsData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return [];
    const { data: feesData, error: feesError } = await supabase
        .from("fees")
        .select("*")
        .eq("user_id", user.id);
    if (feesError)
        throw feesError;
    return (feesData || [])
        .map((fee) => {
        const student = studentsData.find(s => s.id === fee.student_id);
        return {
            ...fee,
            students: student ? {
                name: student.name,
                photo: student.photo,
                join_date: student.join_date,
                status: student.status,
                end_date: student.end_date
            } : null
        };
    })
        .filter((fee) => fee.students !== null)
        .sort((a, b) => new Date(b.payment_date).getTime() - new Date(a.payment_date).getTime());
};
export const updateFeeStatus = async (id, status) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    const { error } = await supabase
        .from("fees")
        .update({
        status,
        payment_date: new Date().toISOString().split('T')[0]
    })
        .eq("id", id)
        .eq("user_id", user.id);
    if (error)
        throw error;
};
export const markFeeAsPaid = async (id) => {
    await updateFeeStatus(id, 'paid');
};
export const markFeeAsUnpaid = async (id) => {
    await updateFeeStatus(id, 'unpaid');
};
export const deleteFee = async (id) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        throw new Error("User not authenticated");
    try {
        const { error: txErr } = await supabase
            .from("money_transactions")
            .delete()
            .eq("fee_id", id)
            .eq("user_id", user.id);
        if (txErr) {
            console.warn("money_transactions delete warning:", txErr);
        }
    }
    catch (txErr) {
        console.warn("Could not delete from money_transactions:", txErr);
    }
    const { error } = await supabase
        .from("fees")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);
    if (error)
        throw error;
};
export const updatePayment = async (id, paymentData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    const { error } = await supabase
        .from("fees")
        .update({
        ...paymentData
    })
        .eq("id", id)
        .eq("user_id", user.id);
    if (error)
        throw error;
    try {
        await supabase
            .from("money_transactions")
            .update({
            amount: paymentData.amount,
            transaction_date: paymentData.payment_date || new Date().toISOString().split('T')[0],
            title: `Fee Payment - ${paymentData.fee_month || 'General'}`
        })
            .eq("fee_id", id)
            .eq("user_id", user.id);
    }
    catch (txErr) {
        console.warn("Could not update money_transactions:", txErr);
    }
};
export const addPayment = async (paymentData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return;
    const feePayload = {
        ...paymentData,
        user_id: user.id,
        created_at: new Date().toISOString()
    };
    const { data: insertedFee, error } = await supabase
        .from("fees")
        .insert(feePayload)
        .select()
        .single();
    if (error)
        throw error;
    // Insert corresponding record into money_transactions table safely
    if (insertedFee) {
        try {
            await supabase.from("money_transactions").insert({
                user_id: user.id,
                title: `Fee Payment - ${paymentData.fee_month || 'General'}`,
                amount: paymentData.amount,
                is_income: true,
                transaction_date: paymentData.payment_date || new Date().toISOString().split('T')[0],
                fee_id: insertedFee.id
            });
        }
        catch (txErr) {
            console.warn("Could not insert into money_transactions:", txErr);
        }
    }
};
