function longest(s) {
    let st = [];
    let ans = 0;

    st.push(-1);

    for (let i = 0; i < s.length; i++) {

        if (s[i] == "(") {
            st.push(i);
        } else {

            st.pop();

            if (st.length == 0) {
                st.push(i);
            } else {
                let len = i - st[st.length - 1];

                if (len > ans) {
                    ans = len;
                }
            }
        }
    }

    return ans;
}

const fs = require("fs");
let s = fs.readFileSync(0, "utf8").trim();

console.log(longest(s));