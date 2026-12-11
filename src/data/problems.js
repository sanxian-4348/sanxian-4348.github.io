/**
 * 解題詳細頁。key 是網址路徑。
 * steps / examples / complexity 的文字可以使用 <code> 標籤。
 * 程式碼用反引號字串直接貼上，不需要跳脫 < > 符號。
 */

const apcsBack = { to: '/code/apcs', label: '返回 APCS 目錄' };

export const problems = {
    '/code/apcs/b964': {
        pageTitle: 'APCS 201603-1 成績指標',
        logo: 'Sanxian — APCS Archive',
        back: apcsBack,
        hero: {
            subtitle: 'APCS 201603 / BASIC IMPLEMENTATION',
            title: '成績指標',
            quote: '排序成績後，找出最高不及格分數與最低及格分數。',
            meta: ['PROBLEM / B964', 'LANGUAGE / C++'],
        },
        description: {
            heading: '找出班級中的成績指標',
            text: '及格分數為 60 分。請將所有成績由小到大排序，再找出不及格學生中的最高分，以及及格學生中的最低分。',
        },
        input: '第一行輸入學生人數，第二行輸入每位學生的成績，分數介於 0 到 100。',
        output: '輸出排序後的成績、最高不及格分數，以及最低及格分數。若不存在對應分數，分別輸出 best case 或 worst case。',
        steps: [
            { title: '排序', text: '使用 <code>sort</code> 將成績由小到大排列，方便分界與輸出。' },
            { title: '尋找及格分界', text: '<code>lower_bound</code> 找到第一個大於或等於 60 的位置；它的前一格就是最高不及格分數。' },
            { title: '處理兩種極端情況', text: '分界位置在開頭代表全數及格，輸出 best case；分界位置在結尾代表全數不及格，輸出 worst case。' },
        ],
        code: {
            file: 'B964.CPP',
            badge: 'STL',
            source: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int student;
    cin >> student;

    vector<int> scores(student);
    for (int i = 0; i < student; i++) {
        cin >> scores[i];
    }

    sort(scores.begin(), scores.end());

    for (int i = 0; i < student; i++) {
        if (i > 0) {
            cout << ' ';
        }
        cout << scores[i];
    }
    cout << '\\n';

    auto firstPass = lower_bound(scores.begin(), scores.end(), 60);

    if (firstPass == scores.begin()) {
        cout << "best case\\n";
    } else {
        cout << *(firstPass - 1) << '\\n';
    }

    if (firstPass == scores.end()) {
        cout << "worst case\\n";
    } else {
        cout << *firstPass << '\\n';
    }
}`,
        },
        tags: ['APCS', 'SORTING', 'BINARY SEARCH', 'C++'],
    },

    '/code/apcs/p918': {
        pageTitle: 'TOI 初選 202512-b1 串燒',
        logo: 'Sanxian — APCS Archive',
        back: apcsBack,
        hero: {
            subtitle: 'TOI 202512 / BASIC IMPLEMENTATION',
            title: '串燒',
            quote: '統計每種串燒的訂購量與送餐量，確認漏上與多上的數量。',
            meta: ['PROBLEM / 202512-B1', 'LANGUAGE / C++'],
        },
        description: {
            heading: '確認串燒是否漏上或多上',
            text: '共有 M 個人到串燒店用餐，每個人各自點了一些串燒，但送餐後所有串燒混在一起。請根據大家的訂單，計算店家漏上了幾個，以及多送了幾個。',
        },
        input: '第一行輸入送上的串燒數量 N 與人數 M。第二行輸入 N 個送上的品項編號。接下來 M 行，每行先輸入該客人的訂購數量，再輸入各品項編號。',
        output: '輸出兩個整數，依序表示漏上的串燒數量與多上的串燒數量。',
        constraints: '1 ≤ N ≤ 10000、1 ≤ M ≤ 10。每個品項編號介於 1 到 100 之間，每位客人訂購 1 到 100 個串燒。',
        steps: [
            { title: '統計送餐數量', text: '使用 <code>delivered</code> 陣列，依品項編號記錄店家實際送上的數量。' },
            { title: '統計訂購數量', text: '讀取每位客人的明細，將相同品項的數量累加到 <code>ordered</code> 陣列。' },
            { title: '比較每個品項', text: '若訂購量大於送餐量，差值就是漏上的數量；反之，差值就是多上的數量。最後將所有品項的差值分別加總。' },
        ],
        examples: [
            { label: 'EXAMPLE 1', text: '送上 5 個品項 1、4 個品項 2 和 1 個品項 4；實際訂購 4 個品項 1、4 個品項 2 和 2 個品項 3。因此品項 3 漏了 2 個，品項 1 與品項 4 各多了 1 個，答案為 <code>2 2</code>。' },
        ],
        code: {
            file: 'P918.CPP',
            badge: 'COUNTING',
            source: `#include <iostream>
using namespace std;

int main() {
    int n, m;
    int delivered[101] = {}, ordered[101] = {};

    cin >> n >> m;

    for (int i = 0; i < n; ++i) {
        int item;
        cin >> item;
        ++delivered[item];
    }

    for (int person = 0; person < m; ++person) {
        int quantity;
        cin >> quantity;

        for (int i = 0; i < quantity; ++i) {
            int item;
            cin >> item;
            ++ordered[item];
        }
    }

    int missing = 0;
    int extra = 0;

    for (int item = 1; item <= 100; ++item) {
        if (ordered[item] > delivered[item]) {
            missing += ordered[item] - delivered[item];
        } else {
            extra += delivered[item] - ordered[item];
        }
    }

    cout << missing << ' ' << extra << '\\n';
    return 0;
}`,
        },
        complexity: '讀取所有資料需要 O(N + ΣP<sub>j</sub>)，最後只需檢查 100 種品項，因此總時間複雜度為 O(N + ΣP<sub>j</sub> + 100)。兩個陣列的大小固定為 101，空間複雜度為 O(100)。',
        tags: ['TOI', 'COUNTING', 'IMPLEMENTATION', 'C++'],
    },
};
