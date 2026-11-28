import { format, parseISO } from "date-fns";
export const groupByMonth = (history) => {
    return history.reduce((acc, record) => {
        const month = format(parseISO(record.date), "MMMM yyyy");
        if (!acc[month])
            acc[month] = [];
        acc[month].push(record);
        return acc;
    }, {});
};
