export const formatPhoneNumber = (number: string) => {
    if (!number) return '';

    // Remove spaces and dashes to normalize input
    number = number.replace(/[\s-]/g, '');

    // Ensure it starts with +855 or add it automatically
    if (!number.startsWith('+855')) {
        if (number.startsWith('0')) {
            number = '+855' + number.slice(1); // Convert "012333555" → "+85512333555"
        } else {
            number = '+855' + number; // Fallback (in case the user enters 12333555)
        }
    }

    // Match and format the number correctly
    const regex = /^(\+855)0?(\d{1,2})(\d{3})(\d{3,4})$/;
    return number.replace(regex, (_, country, part1, part2, part3) =>
        `${country} ${part1}-${part2}-${part3}`
    );
};
