// True when a value is empty or still a YOUR_ placeholder
export const isPlaceholder = (value) => !value || /^YOUR_/.test(value);
