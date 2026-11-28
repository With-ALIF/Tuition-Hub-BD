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
export const fetchWallets = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return [];
    let { data, error } = await supabase
        .from("money_wallets")
        .select("*")
        .eq("user_id", user.id);
    if (error) {
        const fallback = await supabase
            .from("wallets")
            .select("*")
            .eq("user_id", user.id);
        if (fallback.error) {
            console.error("Error fetching wallets:", fallback.error);
            return [];
        }
        return fallback.data || [];
    }
    return data || [];
};
export const createWallet = async (name, accountName, type = "other") => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        throw new Error("User not authenticated");
    const payload = {
        user_id: user.id,
        name,
        account_name: accountName || null,
        type,
        color: type === "bkash" ? "#e11d48" : type === "rocket" ? "#7c3aed" : type === "nagad" ? "#ea580c" : "#475569",
        icon: type === "cash" ? "dollar-sign" : "wallet"
    };
    let { data, error } = await supabase
        .from("money_wallets")
        .insert(payload)
        .select()
        .single();
    if (error) {
        const fallback = await supabase
            .from("wallets")
            .insert(payload)
            .select()
            .single();
        if (fallback.error)
            throw fallback.error;
        return fallback.data;
    }
    return data;
};
export const fetchFees = async (studentsData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return [];
    const walletsData = await fetchWallets();
    const { data: feesData, error: feesError } = await supabase
        .from("fees")
        .select("*")
        .eq("user_id", user.id);
    if (feesError)
        throw feesError;
    return (feesData || [])
        .map((fee) => {
        const student = studentsData.find(s => s.id === fee.student_id);
        const wallet = walletsData.find((w) => w.id === fee.wallet_id);
        return {
            ...fee,
            wallet: wallet ? {
                name: wallet.name,
                color: wallet.color,
                icon: wallet.icon
            } : null,
            students: student ? {
                name: student.name,
                photo: student.photo,
                join_date: student.join_date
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
        ...paymentData,
        wallet_id: paymentData.wallet_id || null
    })
        .eq("id", id)
        .eq("user_id", user.id);
    if (error)
        throw error;
    try {
        await supabase
            .from("money_transactions")
            .update({
            wallet_id: paymentData.wallet_id || null,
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
        wallet_id: paymentData.wallet_id || null,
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
                wallet_id: paymentData.wallet_id || null,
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
