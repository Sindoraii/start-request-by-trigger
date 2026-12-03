export const getMaxContentBySize = (size,text) => {
    if(text.length > size) {
        if(text[size-1] === ".") {
            return text.slice(0,size) + "..";
        } else {
            return text.slice(0,size) + "...";
        }
    } else {
        return text;
    }
}
