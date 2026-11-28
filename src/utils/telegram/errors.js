import { supabase } from "../../lib/supabase";
export var OperationType;
(function (OperationType) {
    OperationType["CREATE"] = "create";
    OperationType["UPDATE"] = "update";
    OperationType["DELETE"] = "delete";
    OperationType["LIST"] = "list";
    OperationType["GET"] = "get";
    OperationType["WRITE"] = "write";
})(OperationType || (OperationType = {}));
export async function handleSupabaseError(error, operationType, path) {
    const { data: { user } } = await supabase.auth.getUser();
    const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
            userId: user?.id,
            email: user?.email,
        },
        operationType,
        path
    };
    console.error('Supabase Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
}
