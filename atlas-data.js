// Original, offline reference notes. All space bounds are auxiliary unless stated.
window.atlasCatalog = [
{
 id:'complexity',title:'Complexity',subtitle:'Understand how algorithms scale.',icon:'curve',art:'complexity',
 columns:['Growth','Common example','At n = 1,000'],
 intro:'Time complexity describes how work grows with input size. Space complexity describes memory growth. These are mathematical models, not measurements in seconds or bytes.',
 entries:[
 ['constant','O(1)','Read an array element','1','Work does not grow with n. A constant can still be expensive.','int first = a[0];'],
 ['logarithmic','O(log n)','Binary search','≈ 10','Halving the candidate range at every step produces logarithmic growth. The log base is irrelevant to asymptotic notation.','while (n > 1) n /= 2;'],
 ['linear','O(n)','Scan an array','1,000','Each element is processed once, assuming the work per element is constant.','for (int x : a) sum += x;'],
 ['linearithmic','O(n log n)','Merge sort','≈ 9,966','Logarithmically many levels, with linear total work at each level.'],
 ['quadratic','O(n²)','Enumerate pairs','1,000,000','Two nested loops can be quadratic when each performs n iterations. Dependent bounds can still sum to Θ(n²).','for (int i = 0; i < n; i++)\n    for (int j = i + 1; j < n; j++)\n        process(i, j);'],
 ['cubic','O(n³)','Enumerate triples','1,000,000,000','Three independent loops each of length n. Some graph algorithms also have cubic cost.'],
 ['exponential','O(2ⁿ)','Enumerate subsets','≈ 1.07 × 10³⁰¹','Every element creates an include/exclude choice. Materializing each subset costs an additional factor up to n.'],
 ['factorial','O(n!)','Enumerate permutations','≈ 4.02 × 10²⁵⁶⁷','There are n! possible orders of n distinct values. Copying each permutation takes O(n) extra work per result.']
 ],
 notes:[
 ['Big O, Ω and Θ','O is an asymptotic upper bound; Ω is a lower bound; Θ is a tight bound. They are not synonyms for worst, best and average case. You can describe any case using any of the three notations. For a linear scan that stops at its first match, best-case time is Θ(1), worst-case time Θ(n).'],
 ['Auxiliary vs total space','Auxiliary space counts working memory, including the call stack, but excludes input and output. Total space counts those too. State explicitly which convention you use. In-place does not always mean O(1) stack space.'],
 ['Amortized analysis','An ArrayList append is typically constant time but may copy n elements when the internal array grows. Over many appends with geometric growth, total copying is O(n), so append costs O(1) amortized. This is not the same as average-case analysis.'],
 ['Recurrence intuition','T(n) = T(n/2) + O(1) gives O(log n). T(n) = 2T(n/2) + O(n) gives O(n log n). T(n) = T(n−1) + O(n) gives O(n²). Count recursive depth for stack space.'],
 ['Constraints as a rule of thumb','For n around 10–20, exponential algorithms may fit. At n around 1,000, quadratic work may fit. At n around 100,000, prefer O(n log n) or O(n). These are rough starting points: memory, constants, time limits, language and multiple test cases matter.']
 ]
},
{
 id:'structures',title:'Data Structures',subtitle:'Choose the right representation.',icon:'layers',art:'structures',
 columns:['Structure','Access / lookup','Insert','Delete','Storage'],
 intro:'A data structure trades time, space and ordering guarantees. Bounds below are for standard implementations; n is the number of stored elements, V vertices and E edges.',
 entries:[
 ['array','Array','O(1) index; O(n) value','O(n) at index','O(n) at index','O(n)','Contiguous indexed storage. Inserting/removing within a logical array means shifting elements; a fixed Java array cannot grow.','int[] a = new int[5];\na[2] = 42;'],
 ['dynamic-array','Dynamic array','O(1) index; O(n) value','O(1) amortized append; O(n) middle','O(1) end; O(n) middle','O(n)','Resizable storage with extra capacity. Reallocation is costly individually but amortized append is efficient.','List<Integer> a = new ArrayList<>();\na.add(42); a.get(0);'],
 ['linked-list','Linked list','O(n)','O(1) given node','O(1) given predecessor / doubly linked node','O(n)','Node references avoid shifting. Searching for the position costs O(n); singly linked deletion needs the predecessor (or head case).'],
 ['stack','Stack','O(1) top','O(1) amortized push','O(1) amortized pop','O(n)','LIFO: useful for nested expressions, backtracking and monotonic stacks.','Deque<Integer> s = new ArrayDeque<>();\ns.push(3); s.pop();'],
 ['queue','Queue / deque','O(1) ends','O(1) amortized at allowed end','O(1) amortized at allowed end','O(n)','FIFO queues support BFS. Deques support both ends and sliding window extrema.','Deque<Integer> q = new ArrayDeque<>();\nq.offerLast(5); q.pollFirst();'],
 ['heap','Binary heap','O(1) root; O(n) arbitrary','O(log n)','O(log n) root; O(n) find arbitrary','O(n)','A heap maintains partial order; the root is min or max. Building a heap bottom-up costs O(n).','PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(7); pq.peek();'],
 ['hash-table','Hash table','O(1) expected','O(1) expected amortized','O(1) expected','O(n)','No sorted order. Depends on hashing and collisions. A traditional chained hash table can degrade to O(n) per operation; Java HashMap has implementation-specific collision defenses.'],
 ['bst','Binary search tree','O(h)','O(h)','O(h)','O(n)','h is height. Unbalanced trees may become chains (h = O(n)); balanced trees keep h = O(log n). Inorder traversal gives sorted keys.'],
 ['balanced-tree','Balanced search tree','O(log n)','O(log n)','O(log n)','O(n)','Red-black and AVL trees guarantee logarithmic height. Useful for ordered maps, ranges, predecessor and successor.'],
 ['adjacency-list','Graph · adjacency list','O(deg(u)) edge check','O(1) amortized append','O(deg(u)) by value','O(V + E)','Good for sparse graphs. Traversing all neighbors is proportional to degree. Undirected edges are stored twice.'],
 ['adjacency-matrix','Graph · adjacency matrix','O(1) edge check','O(1)','O(1)','O(V²)','Good when graph is dense or constant-time edge lookup matters. Listing neighbors takes O(V).']
 ],
 notes:[
 ['Picking by operation','Fast random indexing → array. Frequent LIFO/FIFO → deque. Membership or counts → hash map/set. Repeated min/max removal → heap. Sorted ranges → balanced tree. Sparse graph traversal → adjacency list.'],
 ['Memory trade-offs','Linked structures have reference/object overhead. Hash tables have buckets and spare capacity. An adjacency matrix uses quadratic space even if only a few edges exist.']
 ]
},
{
 id:'sorting',title:'Sorting',subtitle:'Time, space, stability and Java implementations.',icon:'sort',art:'sorting',
 columns:['Algorithm','Best time','Average time','Worst time','Aux. space','Stable','In-place'],
 intro:'All time columns are asymptotic time complexity; space excludes the input array and includes recursion. Stability preserves the relative order of equal keys. Bounds describe the implementations shown (or conventional versions where noted).',
 entries:[
 ['bubble','Bubble sort','O(n)','O(n²)','O(n²)','O(1)','Yes','Yes','Swap adjacent inversions; stop if a pass makes no swaps. Adaptive to already sorted input. Stable because equal elements are not swapped.',`static void bubble(int[] a) {
    for (int end = a.length - 1; end > 0; end--) {
        boolean swapped = false;
        for (int j = 0; j < end; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`],
 ['selection','Selection sort','O(n²)','O(n²)','O(n²)','O(1)','No','Yes','Find the minimum in the remaining suffix and swap it into place. Not adaptive; few swaps but ordinary swapping can reorder equal keys.',`static void selection(int[] a) {
    for (int i = 0; i < a.length; i++) {
        int m = i;
        for (int j = i + 1; j < a.length; j++)
            if (a[j] < a[m]) m = j;
        int t = a[i]; a[i] = a[m]; a[m] = t;
    }
}`],
 ['insertion','Insertion sort','O(n)','O(n²)','O(n²)','O(1)','Yes','Yes','Insert each element into the sorted prefix by shifting larger elements. Adaptive; excellent for small or nearly sorted arrays.',`static void insertion(int[] a) {
    for (int i = 1; i < a.length; i++) {
        int x = a[i], j = i - 1;
        while (j >= 0 && a[j] > x) {
            a[j + 1] = a[j]; j--;
        }
        a[j + 1] = x;
    }
}`],
 ['merge','Merge sort','O(n log n)','O(n log n)','O(n log n)','O(n)','Yes','No','Split, recursively sort halves, then merge. Use a shared temporary array; choose the left element on ties to preserve stability. Standard version is not adaptive.',`static void mergeSort(int[] a) {
    split(a, new int[a.length], 0, a.length);
}
static void split(int[] a, int[] tmp, int lo, int hi) {
    if (hi - lo <= 1) return;
    int mid = lo + (hi - lo) / 2;
    split(a, tmp, lo, mid);
    split(a, tmp, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi)
        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i < mid) tmp[k++] = a[i++];
    while (j < hi) tmp[k++] = a[j++];
    for (k = lo; k < hi; k++) a[k] = tmp[k];
}`],
 ['quick','Quick sort','O(n log n)','O(n log n) expected','O(n²)','O(log n) expected; O(n) worst','No','Array only','Partition around a pivot. Balanced partitions are fast; bad splits can make quadratic time. Randomization gives expected O(n log n) time on distinct keys, but duplicates can still degrade this two-way partition. In-place partitioning uses a recursive stack.',`static void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int p = lo + (int)(Math.random() * (hi - lo + 1));
    int t = a[p]; a[p] = a[hi]; a[hi] = t;
    int i = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < a[hi]) {
            t = a[i]; a[i++] = a[j]; a[j] = t;
        }
    }
    t = a[i]; a[i] = a[hi]; a[hi] = t;
    quickSort(a, lo, i - 1);
    quickSort(a, i + 1, hi);
}
// Call: quickSort(a, 0, a.length - 1);`],
 ['heap-sort','Heap sort','O(n) all equal; O(n log n) upper','O(n log n)','O(n log n)','O(1)','No','Yes','Build a max heap in linear time; repeatedly swap its max to the end and sift down. The early-exit sift below can stop immediately on equal keys. Not adaptive to sorted order in general.',`static void heapSort(int[] a) {
    for (int i = a.length / 2 - 1; i >= 0; i--)
        sift(a, i, a.length);
    for (int end = a.length - 1; end > 0; end--) {
        int t = a[0]; a[0] = a[end]; a[end] = t;
        sift(a, 0, end);
    }
}
static void sift(int[] a, int i, int size) {
    while (i < size / 2) {
        int j = 2 * i + 1;
        if (j + 1 < size && a[j + 1] > a[j]) j++;
        if (a[i] >= a[j]) break;
        int t = a[i]; a[i] = a[j]; a[j] = t;
        i = j;
    }
}`],
 ['counting','Counting sort','O(n+k)','O(n+k)','O(n+k)','O(n+k)','Yes','No','For integer keys in a small bounded range 0 through k−1. Frequency counts plus prefix sums locate each element. This stable variant uses an output array; reject huge or invalid key ranges.',`static int[] counting(int[] a, int k) {
    int[] count = new int[k], out = new int[a.length];
    for (int x : a) count[x]++;
    for (int i = 1; i < k; i++) count[i] += count[i - 1];
    for (int i = a.length - 1; i >= 0; i--)
        out[--count[a[i]]] = a[i];
    return out;
}`],
 ['radix','LSD radix sort','O(d(n+b))','O(d(n+b))','O(d(n+b))','O(n+b)','Yes','No','Sort nonnegative integer keys digit by digit with stable bucket counting. d is the fixed number of processed digits, b the radix. A negative-key encoding is needed for signed inputs. Here four byte passes sort nonnegative int values.',`static void radix(int[] a) {
    int[] tmp = new int[a.length];
    for (int shift = 0; shift < 32; shift += 8) {
        int[] count = new int[256];
        for (int x : a) count[(x >>> shift) & 255]++;
        for (int i = 1; i < 256; i++) count[i] += count[i - 1];
        for (int i = a.length - 1; i >= 0; i--)
            tmp[--count[(a[i] >>> shift) & 255]] = a[i];
        System.arraycopy(tmp, 0, a, 0, a.length);
    }
}`]
 ],
 notes:[
 ['Which sort should I choose?','Nearly sorted / small input: insertion. Stable general sorting: merge. Fast typical in-memory sorting: quick sort with good pivot and duplicate handling. Guaranteed O(n log n) with O(1) auxiliary space: heap sort. Small integer range: counting. Fixed-width integer keys: radix.'],
 ['Comparison lower bound','Any comparison-based algorithm that sorts arbitrary distinct keys needs Ω(n log n) comparisons in the worst case. Counting and radix escape this bound by using key information beyond pairwise comparisons.']
 ]
},
{
 id:'searching',title:'Searching',subtitle:'Find values, boundaries and feasible answers.',icon:'search',art:'searching',
 columns:['Method','Best time','Worst time','Aux. space','Precondition'],
 intro:'Search for a value or for the first position where a monotonic predicate changes. Pay attention to interval conventions and overflow.',
 entries:[
 ['linear','Linear search','O(1)','O(n)','O(1)','None','Find first match, or -1. Works for unsorted data.',`static int linear(int[] a, int target) {
    for (int i = 0; i < a.length; i++)
        if (a[i] == target) return i;
    return -1;
}`],
 ['binary','Binary search','O(1)','O(log n)','O(1)','Sorted array','Find any occurrence. Maintain inclusive bounds [lo, hi].',`static int binary(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`],
 ['lower-bound','Lower bound','O(log n)','O(log n)','O(1)','Sorted array','First index with a[i] ≥ x, or n. Count values in half-open range [lo, hi).',`static int lowerBound(int[] a, int x) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`],
 ['upper-bound','Upper bound','O(log n)','O(log n)','O(1)','Sorted array','First index with a[i] > x, or n. Count occurrences as upperBound − lowerBound.',`static int upperBound(int[] a, int x) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`],
 ['answer-space','Binary search on answer','O(C log R)','O(C log R)','Depends on check','Monotonic predicate','Find smallest feasible answer in a known feasible upper bound. R is search range size, C the feasibility cost. Return lo after predicate transitions; separately verify a feasible answer exists.',`static long firstTrue(long lo, long hi,
        java.util.function.LongPredicate ok) {
    // 0 <= lo <= hi, and ok(hi) must be true.
    while (lo < hi) {
        long mid = lo + (hi - lo) / 2;
        if (ok.test(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`]
 ],
 notes:[
 ['Binary search checklist','What does the predicate mean? Which half is impossible? Is hi inclusive or exclusive? Does every iteration shrink the range? What happens with an empty input, duplicate values or an absent target?'],
 ['Search before sorting?','Sorting once costs O(n log n) but enables repeated O(log n) searches. For a single unsorted search, O(n) scanning is often better. A hash index trades extra memory for expected constant-time membership.']
 ]
},
{
 id:'collections',title:'Java Collections',subtitle:'APIs and practical complexity guarantees.',icon:'code',art:'collections',
 columns:['Collection','Order','Lookup','Insert','Remove'],
 intro:'These are common Java Collections Framework types. Use import java.util.*; in the examples. Costs are for standard operations on n stored elements; hashing assumes well-distributed hashes and dynamic arrays amortize growth.',
 entries:[
 ['arraylist','ArrayList','Insertion / index','get O(1); contains O(n)','append O(1) amortized','end O(1); indexed O(n)','Default list for indexed reads. Insert at arbitrary index is O(n). Beware remove(int index) vs remove(Object value) for Integer. Allows null.',`List<Integer> a = new ArrayList<>();
a.add(7); a.add(2);
int first = a.get(0);
a.remove(Integer.valueOf(7));`],
 ['linkedlist','LinkedList','Insertion / sequence','get O(n); contains O(n)','ends O(1)','ends O(1); search O(n)','Doubly linked List and Deque. Avoid indexed loops; use iteration. Allows null, but null is ambiguous with poll returning null. Prefer ArrayDeque for typical queues.',`Deque<Integer> list = new LinkedList<>();
list.addFirst(5);
list.addLast(8);
list.pollFirst();`],
 ['hashmap','HashMap','Unspecified','expected O(1)','expected O(1) amortized','expected O(1)','Map key→value. Allows a null key and null values. Consistent equals/hashCode are essential; mutable keys can break lookup. No general worst-case O(1) guarantee.',`Map<Integer, Integer> freq = new HashMap<>();
for (int x : a)
    freq.merge(x, 1, Integer::sum);
int count = freq.getOrDefault(7, 0);
for (Map.Entry<Integer,Integer> e : freq.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}`],
 ['hashset','HashSet','Unspecified','expected O(1)','expected O(1) amortized','expected O(1)','Unique values; supports one null. add returns false for an existing element.',`Set<Integer> seen = new HashSet<>();
if (!seen.add(x)) {
    // x already existed
}`],
 ['linkedhashmap','LinkedHashMap','Insertion; optional access order','expected O(1)','expected O(1) amortized','expected O(1)','HashMap with predictable encounter order. Access-order mode is useful for designing LRU caches; not automatically size-limited.',`Map<Integer,String> m = new LinkedHashMap<>();
m.put(2, "two"); m.put(1, "one");`],
 ['linkedhashset','LinkedHashSet','Insertion','expected O(1)','expected O(1) amortized','expected O(1)','Preserve first insertion order while deduplicating.',`Set<Integer> unique = new LinkedHashSet<>(a);`],
 ['treemap','TreeMap','Sorted keys','O(log n)','O(log n)','O(log n)','Navigable ordered map. Natural ordering normally rejects null keys; comparator can define a different policy. Null values allowed. Comparator equality determines key identity.',`NavigableMap<Integer,String> map = new TreeMap<>();
map.put(10, "ten"); map.put(20, "twenty");
Integer next = map.ceilingKey(12); // 20
Integer prev = map.floorKey(12); // 10`],
 ['treeset','TreeSet','Sorted values','O(log n)','O(log n)','O(log n)','Sorted unique values; lower/higher are strict, floor/ceiling inclusive. Same comparator caveat as TreeMap.',`NavigableSet<Integer> set = new TreeSet<>();
set.add(3); set.add(8);
Integer next = set.higher(3); // 8`],
 ['arraydeque','ArrayDeque','Deque order','peek ends O(1); contains O(n)','ends O(1) amortized','ends O(1) amortized','LIFO and FIFO using a resizable array. No null elements. poll/peek return null when empty; remove/pop throw.',`Deque<Integer> q = new ArrayDeque<>();
q.offerLast(5); q.pollFirst(); // queue
q.push(9); q.pop();            // stack`],
 ['priorityqueue','PriorityQueue','Heap, only head ordered','peek O(1); contains O(n)','offer O(log n) amortized','poll O(log n); by value O(n)','Min heap by default; comparator can reverse order. Iteration is not sorted. No null. Use Integer.compare or reversed comparators instead of subtraction (overflow).',`PriorityQueue<Integer> min = new PriorityQueue<>();
PriorityQueue<Integer> max =
    new PriorityQueue<>(Comparator.reverseOrder());
min.offer(3); min.offer(1);
int smallest = min.poll();`],
 ['arrays','Arrays / Collections','Utility methods','Depends on method','—','—','Utility classes rather than data containers. Arrays.sort sorts arrays; Collections.sort or List.sort sorts mutable lists. Binary search requires compatible sorted order. Lists from Arrays.asList have fixed size.',`Arrays.sort(nums);
int i = Arrays.binarySearch(nums, target);
List<Integer> list = new ArrayList<>(Arrays.asList(3, 1, 2));
list.sort(Comparator.naturalOrder());`]
 ],
 notes:[
 ['Map vs Set vs List','List preserves sequence and duplicates. Set stores unique values. Map associates keys with values. Choose a sorted variant only when ordering operations are needed.'],
 ['Common pitfalls','Use .equals() for object value equality, not ==. Check isEmpty() before destructive operations that throw. Avoid structural modification inside a for-each loop; use Iterator.remove where supported. Standard collections are generally not thread-safe.']
 ]
},
{
 id:'patterns',title:'Algorithmic Patterns',subtitle:'Recognize the shape of a problem.',icon:'patterns',art:'patterns',
 columns:['Pattern','Recognize it when…','Typical time'],
 intro:'Patterns are techniques, not fixed complexity guarantees. The time estimates assume the particular standard use described in each entry.',
 entries:[
 ['two-pointers','Two pointers','Sorted pair or shrinking range','O(n)','Maintain two indices and eliminate impossible pairs. Sorted two-sum moves left if the sum is too small and right if too large. Sorting first costs O(n log n).',`int l = 0, r = a.length - 1;
while (l < r) {
    long sum = (long) a[l] + a[r];
    if (sum == target) break;
    if (sum < target) l++;
    else r--;
}`],
 ['window','Sliding window','Contiguous range with maintainable condition','O(n)','Expand right, shrink left until valid. Each pointer moves at most n times. For positive integers, find shortest subarray with sum ≥ target by shrinking while valid; arbitrary negatives break that monotonic sum rule.',`int left = 0, best = a.length + 1;
long sum = 0;
for (int right = 0; right < a.length; right++) {
    sum += a[right];
    while (sum >= target && left <= right) {
        best = Math.min(best, right - left + 1);
        sum -= a[left++];
    }
}
// target > 0; all a[i] > 0; best > n means absent.`],
 ['prefix','Prefix sum','Repeated range sums / subarray sum','O(n) build; O(1) query','Use prefix[i] as the sum before index i. For subarrays summing to k, find earlier prefix values equal to current−k using a frequency map, even with negatives.',`long[] prefix = new long[a.length + 1];
for (int i = 0; i < a.length; i++)
    prefix[i + 1] = prefix[i] + a[i];
// Sum on [l, r] inclusive:
long sum = prefix[r + 1] - prefix[l];`],
 ['hashing','Hashing','Frequency, membership, complement','O(n) expected','Trade memory for fast expected lookup. For two-sum in an unsorted array, store seen values and check the complement before inserting.',`Set<Long> seen = new HashSet<>();
for (int x : a) {
    if (seen.contains((long) target - x)) {
        // A pair exists.
        break;
    }
    seen.add((long) x);
}`],
 ['recursion','Recursion','Self-similar smaller subproblem','Depends on recurrence','Specify a base case, shrink the input, and combine answers. Call stack counts toward auxiliary space. For a tree, depth starts at zero for a null node.',`static int height(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`],
 ['backtracking','Backtracking','Enumerate valid choices','Often exponential','Choose, explore, undo. Prune only if no completion can succeed. Subset enumeration has 2ⁿ leaves and copying results may cost O(n·2ⁿ).',`static void subsets(int[] a, int i, List<Integer> path,
        List<List<Integer>> out) {
    if (i == a.length) {
        out.add(new ArrayList<>(path));
        return;
    }
    subsets(a, i + 1, path, out);
    path.add(a[i]);
    subsets(a, i + 1, path, out);
    path.remove(path.size() - 1);
}`],
 ['greedy','Greedy','Locally optimal choice with proof','Often O(n log n) sorting','For maximum non-overlapping half-open intervals, choose the earliest finishing interval first. An exchange argument shows that replacing an optimal solution’s first interval with the earliest-ending one cannot reduce remaining opportunities.',`Arrays.sort(intervals, Comparator.comparingInt(x -> x[1]));
int count = 0, end = Integer.MIN_VALUE;
for (int[] p : intervals) {
    if (p[0] >= end) { count++; end = p[1]; }
}`],
 ['dp','Dynamic programming','Overlapping subproblems + optimal substructure','States × transitions','Define state, recurrence, base cases and evaluation order. Example: number of ways to climb n stairs with steps of 1 or 2 is ways(n−1)+ways(n−2).',`static long stairs(int n) {
    long prev = 1, cur = 1;
    for (int i = 2; i <= n; i++) {
        long next = prev + cur;
        prev = cur; cur = next;
    }
    return cur;
}
// n >= 0; long fits only for bounded n.`],
 ['monotonic-stack','Monotonic stack','Nearest greater / smaller element','O(n)','Keep indices in monotonic order. Each index is pushed and popped at most once. Example: next strictly greater value for each index.',`int[] next = new int[a.length];
Arrays.fill(next, -1);
Deque<Integer> s = new ArrayDeque<>();
for (int i = 0; i < a.length; i++) {
    while (!s.isEmpty() && a[s.peek()] < a[i])
        next[s.pop()] = a[i];
    s.push(i);
}`],
 ['bfs','Breadth-first search','Shortest unweighted path / levels','O(V+E)','Use a queue; mark visited when enqueued, not dequeued, to avoid duplicates. dist records shortest unweighted distance. Adjacency list graph example.',`int[] dist = new int[graph.size()];
Arrays.fill(dist, -1);
Deque<Integer> q = new ArrayDeque<>();
dist[start] = 0; q.offer(start);
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : graph.get(u)) {
        if (dist[v] != -1) continue;
        dist[v] = dist[u] + 1;
        q.offer(v);
    }
}`],
 ['dfs','Depth-first search','Reachability, components, tree traversal','O(V+E)','Explore neighbors recursively or with a stack. Mark visited before recurring. For very deep graphs use an explicit stack to avoid stack overflow.',`static void dfs(int u, List<List<Integer>> g,
        boolean[] seen) {
    seen[u] = true;
    for (int v : g.get(u))
        if (!seen[v]) dfs(v, g, seen);
}`]
 ],
 notes:[
 ['Decide from the constraints','First estimate brute-force time. Look for repeated computations, monotonic conditions, contiguous ranges, sorted order or a graph relationship. Then pick the invariant that makes the improvement correct.'],
 ['Before submitting','Explain why the technique does not miss any valid answer. Test empty/minimal inputs, duplicates, negative values, overflow, disconnected graphs and edge constraints as applicable. State time and auxiliary space.']
 ]
}
];
