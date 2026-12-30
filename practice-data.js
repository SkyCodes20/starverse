// The five sheets in reading order. Problem IDs are shared across sheets.
window.practiceData = {
  "sheets": [
    {
      "name": "Arrays & Strings",
      "pdf": "leetcode_pdf1_arrays_strings_restructured.pdf",
      "topics": [
        {
          "name": "Arrays",
          "patterns": [
            {
              "name": "Warm-up: basic traversal",
              "hint": "Spot it when: Plain loops and counters. Four are enough.",
              "section": "A",
              "items": [
                {
                  "id": 66
                },
                {
                  "id": 485
                },
                {
                  "id": 747
                },
                {
                  "id": 896
                }
              ]
            },
            {
              "name": "Sorting & max/min tracking",
              "hint": "Spot it when: Sort first, or track the biggest and smallest values seen.",
              "section": "A",
              "items": [
                {
                  "id": 414
                },
                {
                  "id": 628
                },
                {
                  "id": 976
                },
                {
                  "id": 1051
                },
                {
                  "id": 1637
                }
              ]
            },
            {
              "name": "Two pointers",
              "hint": "Spot it when: Sorted input, pairs, in-place rearranging, merging. Opposite ends or slow/fast.",
              "section": "A",
              "items": [
                {
                  "id": 26,
                  "must": true
                },
                {
                  "id": 27
                },
                {
                  "id": 88
                },
                {
                  "id": 283,
                  "must": true
                },
                {
                  "id": 905
                },
                {
                  "id": 922
                },
                {
                  "id": 977
                },
                {
                  "id": 2824
                },
                {
                  "id": 11,
                  "must": true
                },
                {
                  "id": 80
                },
                {
                  "id": 167,
                  "must": true
                }
              ]
            },
            {
              "name": "Partitioning (Dutch National Flag)",
              "hint": "Spot it when: Split into 3 groups in one pass.",
              "section": "A",
              "items": [
                {
                  "id": 75,
                  "must": true
                }
              ]
            },
            {
              "name": "Sliding window",
              "hint": "Spot it when: Longest, shortest or count of a contiguous subarray.",
              "section": "A",
              "items": [
                {
                  "id": 643,
                  "must": true
                },
                {
                  "id": 209,
                  "must": true
                },
                {
                  "id": 713
                },
                {
                  "id": 904
                },
                {
                  "id": 1004
                },
                {
                  "id": 1343
                }
              ]
            },
            {
              "name": "Prefix sum & prefix-suffix arrays",
              "hint": "Spot it when: Range sums, or an answer that depends on everything left and right.",
              "section": "A",
              "items": [
                {
                  "id": 303,
                  "must": true
                },
                {
                  "id": 724,
                  "must": true
                },
                {
                  "id": 1480
                },
                {
                  "id": 1732
                },
                {
                  "id": 1991
                },
                {
                  "id": 2574
                },
                {
                  "id": 238,
                  "must": true
                }
              ]
            },
            {
              "name": "Hashing (frequency map / seen-set)",
              "hint": "Spot it when: Duplicates, pairs, 'have I seen this before?', counting.",
              "section": "A",
              "items": [
                {
                  "id": 1,
                  "must": true
                },
                {
                  "id": 217,
                  "must": true
                },
                {
                  "id": 219
                },
                {
                  "id": 349
                },
                {
                  "id": 350
                },
                {
                  "id": 1207
                },
                {
                  "id": 1365
                },
                {
                  "id": 1512
                },
                {
                  "id": 1636
                },
                {
                  "id": 2215
                },
                {
                  "id": 128,
                  "must": true
                }
              ]
            },
            {
              "name": "Kadane's algorithm",
              "hint": "Spot it when: Best subarray ending at i, built from the best ending at i-1.",
              "section": "A",
              "items": [
                {
                  "id": 53,
                  "must": true
                },
                {
                  "id": 152
                },
                {
                  "id": 978
                },
                {
                  "id": 1749
                }
              ]
            },
            {
              "name": "Boyer-Moore voting",
              "hint": "Spot it when: Majority element in O(1) space.",
              "section": "A",
              "items": [
                {
                  "id": 169,
                  "must": true
                }
              ]
            },
            {
              "name": "Greedy",
              "hint": "Spot it when: A locally best choice at each step, often after sorting.",
              "section": "A",
              "items": [
                {
                  "id": 121,
                  "must": true
                },
                {
                  "id": 455
                },
                {
                  "id": 561
                },
                {
                  "id": 1710
                },
                {
                  "id": 45
                },
                {
                  "id": 55
                },
                {
                  "id": 122
                },
                {
                  "id": 134
                },
                {
                  "id": 179
                },
                {
                  "id": 1029
                }
              ]
            },
            {
              "name": "Intervals",
              "hint": "Spot it when: Overlaps, merging, minimum removals.",
              "section": "A",
              "items": [
                {
                  "id": 56,
                  "must": true
                },
                {
                  "id": 57
                },
                {
                  "id": 435
                },
                {
                  "id": 452
                },
                {
                  "id": 986
                }
              ]
            },
            {
              "name": "Binary search",
              "hint": "Spot it when: Sorted or rotated input, peaks, sorted matrices.",
              "section": "A",
              "items": [
                {
                  "id": 35
                },
                {
                  "id": 704,
                  "must": true
                },
                {
                  "id": 744
                },
                {
                  "id": 1351
                },
                {
                  "id": 1539
                },
                {
                  "id": 33,
                  "must": true
                },
                {
                  "id": 34,
                  "must": true
                },
                {
                  "id": 74
                },
                {
                  "id": 153
                },
                {
                  "id": 162
                },
                {
                  "id": 852
                }
              ]
            },
            {
              "name": "Binary search on the answer",
              "hint": "Spot it when: 'Smallest value that works', checked with a greedy pass.",
              "section": "A",
              "items": [
                {
                  "id": 875
                },
                {
                  "id": 1011
                }
              ]
            },
            {
              "name": "Cyclic sort / index as hash",
              "hint": "Spot it when: Values in 1..n, missing or duplicate, O(1) space.",
              "section": "A",
              "items": [
                {
                  "id": 268,
                  "must": true
                },
                {
                  "id": 448
                },
                {
                  "id": 645
                },
                {
                  "id": 287
                },
                {
                  "id": 442
                }
              ]
            },
            {
              "name": "Matrix / 2D arrays",
              "hint": "Spot it when: Grid loops, layers, in-place transforms.",
              "section": "A",
              "items": [
                {
                  "id": 118
                },
                {
                  "id": 566
                },
                {
                  "id": 867
                },
                {
                  "id": 1572
                },
                {
                  "id": 36
                },
                {
                  "id": 48,
                  "must": true
                },
                {
                  "id": 54,
                  "must": true
                },
                {
                  "id": 73
                }
              ]
            },
            {
              "name": "Multi-pattern must-dos",
              "hint": "Spot it when: Two ideas together. Start these once the single patterns above feel comfortable.",
              "section": "A",
              "items": [
                {
                  "id": 15,
                  "must": true
                },
                {
                  "id": 16
                },
                {
                  "id": 189,
                  "must": true
                },
                {
                  "id": 560,
                  "must": true
                }
              ]
            },
            {
              "name": "Extra warm-ups",
              "hint": "Why it can wait: Simple loops. Nothing here that the four warm-ups in Section A do not already cover.",
              "section": "B",
              "items": [
                {
                  "id": 989
                },
                {
                  "id": 1295
                },
                {
                  "id": 1389
                },
                {
                  "id": 1431
                },
                {
                  "id": 1470
                },
                {
                  "id": 1672
                },
                {
                  "id": 1822
                },
                {
                  "id": 1827
                },
                {
                  "id": 1920
                },
                {
                  "id": 2057
                }
              ]
            },
            {
              "name": "Sorting & max/min extras",
              "hint": "Why it can wait: Variations of the Section A problems.",
              "section": "B",
              "items": [
                {
                  "id": 1464
                },
                {
                  "id": 1913
                }
              ]
            },
            {
              "name": "Partitioning extra",
              "hint": "Why it can wait: Same idea as Sort Colors with a pivot.",
              "section": "B",
              "items": [
                {
                  "id": 2161
                }
              ]
            },
            {
              "name": "Sliding window extras",
              "hint": "Why it can wait: Variations once the main templates are comfortable.",
              "section": "B",
              "items": [
                {
                  "id": 1052
                },
                {
                  "id": 1493
                }
              ]
            },
            {
              "name": "Prefix sum extra",
              "hint": "Why it can wait: 2D version. Useful, but rarely asked early.",
              "section": "B",
              "items": [
                {
                  "id": 304
                }
              ]
            },
            {
              "name": "Difference array",
              "hint": "Why it can wait: A specialised technique, rarely asked in internship rounds, and no later PDF repeats it.",
              "section": "B",
              "items": [
                {
                  "id": 1854
                },
                {
                  "id": 370
                },
                {
                  "id": 1094
                },
                {
                  "id": 1109
                }
              ]
            },
            {
              "name": "Hashing extra",
              "hint": "Why it can wait: A harder meet-in-the-middle variant.",
              "section": "B",
              "items": [
                {
                  "id": 454
                }
              ]
            },
            {
              "name": "Kadane extra",
              "hint": "Why it can wait: Kadane with a twist.",
              "section": "B",
              "items": [
                {
                  "id": 1186
                }
              ]
            },
            {
              "name": "Boyer-Moore extra",
              "hint": "Why it can wait: A harder version of the voting idea.",
              "section": "B",
              "items": [
                {
                  "id": 229
                }
              ]
            },
            {
              "name": "Greedy (hard)",
              "hint": "Why it can wait: A Hard, and not needed for early interviews.",
              "section": "B",
              "items": [
                {
                  "id": 135
                }
              ]
            },
            {
              "name": "Intervals extras",
              "hint": "Why it can wait: Meeting Rooms I and II are Premium.",
              "section": "B",
              "items": [
                {
                  "id": 252
                },
                {
                  "id": 253
                },
                {
                  "id": 1288
                }
              ]
            },
            {
              "name": "Binary search extras",
              "hint": "Why it can wait: Variants and Hards after the main ones.",
              "section": "B",
              "items": [
                {
                  "id": 81
                },
                {
                  "id": 240
                },
                {
                  "id": 540
                },
                {
                  "id": 2300
                },
                {
                  "id": 154
                }
              ]
            },
            {
              "name": "Binary search on the answer extras",
              "hint": "Why it can wait: More practice on the same idea.",
              "section": "B",
              "items": [
                {
                  "id": 1283
                },
                {
                  "id": 1482
                },
                {
                  "id": 410
                }
              ]
            },
            {
              "name": "Cyclic sort (hard)",
              "hint": "Why it can wait: A Hard that builds on Section A.",
              "section": "B",
              "items": [
                {
                  "id": 41
                }
              ]
            },
            {
              "name": "Matrix extras",
              "hint": "Why it can wait: More grid practice.",
              "section": "B",
              "items": [
                {
                  "id": 119
                },
                {
                  "id": 1260
                },
                {
                  "id": 2022
                },
                {
                  "id": 59
                },
                {
                  "id": 289
                },
                {
                  "id": 498
                }
              ]
            },
            {
              "name": "Multi-pattern (second pass)",
              "hint": "Why it can wait: Two or three ideas at once. Do these after finishing the rest of the PDFs.",
              "section": "B",
              "items": [
                {
                  "id": 697
                },
                {
                  "id": 18
                },
                {
                  "id": 31
                },
                {
                  "id": 325
                },
                {
                  "id": 523
                },
                {
                  "id": 525
                },
                {
                  "id": 918
                },
                {
                  "id": 930
                },
                {
                  "id": 974
                },
                {
                  "id": 1248
                },
                {
                  "id": 1423
                },
                {
                  "id": 1658
                },
                {
                  "id": 1695
                },
                {
                  "id": 2461
                },
                {
                  "id": 4
                },
                {
                  "id": 992
                },
                {
                  "id": 1074
                }
              ]
            },
            {
              "name": "Checkpoint problems",
              "hint": "Solve these without looking at a solution. Then check the skills below.",
              "section": "C",
              "items": [
                {
                  "id": 217
                },
                {
                  "id": 1
                },
                {
                  "id": 283
                },
                {
                  "id": 26
                },
                {
                  "id": 88
                },
                {
                  "id": 977
                },
                {
                  "id": 167
                },
                {
                  "id": 643
                },
                {
                  "id": 209
                },
                {
                  "id": 303
                },
                {
                  "id": 724
                },
                {
                  "id": 238
                },
                {
                  "id": 53
                },
                {
                  "id": 121
                },
                {
                  "id": 56
                },
                {
                  "id": 704
                },
                {
                  "id": 33
                },
                {
                  "id": 75
                },
                {
                  "id": 268
                },
                {
                  "id": 560
                }
              ]
            },
            {
              "name": "Sheet 2, Stack: Monotonic stack group",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 496
                },
                {
                  "id": 1475
                },
                {
                  "id": 456
                },
                {
                  "id": 503
                },
                {
                  "id": 735
                },
                {
                  "id": 739
                },
                {
                  "id": 901
                },
                {
                  "id": 907
                },
                {
                  "id": 84
                }
              ]
            },
            {
              "name": "Sheet 2, Stack: multi-pattern block",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 42
                },
                {
                  "id": 85
                }
              ]
            },
            {
              "name": "Sheet 2, Queue & deque: Monotonic deque and multi-pattern block",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 239
                },
                {
                  "id": 862
                }
              ]
            },
            {
              "name": "Sheet 4, Heap: Heap basics & top-K, and Two heaps",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 703
                },
                {
                  "id": 1046
                },
                {
                  "id": 1337
                },
                {
                  "id": 215
                },
                {
                  "id": 347
                },
                {
                  "id": 973
                },
                {
                  "id": 295
                }
              ]
            },
            {
              "name": "Sheet 4, Heap: Greedy with a heap",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 621
                }
              ]
            },
            {
              "name": "Sheet 4, Dynamic programming",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 746
                },
                {
                  "id": 198
                },
                {
                  "id": 213
                },
                {
                  "id": 300,
                  "note": "LIS"
                },
                {
                  "id": 322,
                  "note": "Knapsack"
                },
                {
                  "id": 416,
                  "note": "Knapsack"
                }
              ]
            }
          ],
          "skills": [
            "I can write the opposite-ends and slow/fast templates without looking.",
            "I know when to use a HashSet and when to use a HashMap.",
            "I can tell a fixed window from a variable one and write both.",
            "I can build a prefix sum array and answer a range query in O(1).",
            "I can state the time and space complexity of each solution out loud.",
            "When a submission fails, I can dry run a small input and find the bug."
          ]
        },
        {
          "name": "Strings",
          "patterns": [
            {
              "name": "Basic traversal & implementation",
              "hint": "Spot it when: Character loops, ASCII maths, parsing, building results with StringBuilder.",
              "section": "A",
              "items": [
                {
                  "id": 13
                },
                {
                  "id": 14
                },
                {
                  "id": 58
                },
                {
                  "id": 67
                },
                {
                  "id": 415
                },
                {
                  "id": 929
                },
                {
                  "id": 8
                },
                {
                  "id": 43
                },
                {
                  "id": 443
                }
              ]
            },
            {
              "name": "Two pointers",
              "hint": "Spot it when: Palindromes, reversing, comparing two strings, in-place edits.",
              "section": "A",
              "items": [
                {
                  "id": 125,
                  "must": true
                },
                {
                  "id": 344,
                  "must": true
                },
                {
                  "id": 345
                },
                {
                  "id": 392
                },
                {
                  "id": 557
                },
                {
                  "id": 680
                },
                {
                  "id": 844
                },
                {
                  "id": 1768
                },
                {
                  "id": 151
                }
              ]
            },
            {
              "name": "Palindromes: expand around the centre",
              "hint": "Spot it when: Grow outward from each centre. These two also appear in PDF 4 for the DP method. Do this version now.",
              "section": "A",
              "items": [
                {
                  "id": 5,
                  "must": true,
                  "note": "Manacher / expand around centre"
                },
                {
                  "id": 647,
                  "note": "Manacher / expand around centre"
                }
              ]
            },
            {
              "name": "Sliding window",
              "hint": "Spot it when: Longest, shortest or count of a valid substring.",
              "section": "A",
              "items": [
                {
                  "id": 1876
                },
                {
                  "id": 2379
                },
                {
                  "id": 3,
                  "must": true
                },
                {
                  "id": 424,
                  "must": true
                },
                {
                  "id": 1456
                }
              ]
            },
            {
              "name": "Hashing / frequency counting",
              "hint": "Spot it when: Anagrams, first unique, mapping characters, counting letters.",
              "section": "A",
              "items": [
                {
                  "id": 205
                },
                {
                  "id": 242,
                  "must": true
                },
                {
                  "id": 290
                },
                {
                  "id": 383
                },
                {
                  "id": 387,
                  "must": true
                },
                {
                  "id": 409
                },
                {
                  "id": 771
                },
                {
                  "id": 1189
                },
                {
                  "id": 2351
                },
                {
                  "id": 49,
                  "must": true
                }
              ]
            },
            {
              "name": "Prefix sum on strings",
              "hint": "Spot it when: Running counts over positions.",
              "section": "A",
              "items": [
                {
                  "id": 1422
                }
              ]
            },
            {
              "name": "Greedy",
              "hint": "Spot it when: Local best choice using boundaries or counts.",
              "section": "A",
              "items": [
                {
                  "id": 763
                }
              ]
            },
            {
              "name": "String matching",
              "hint": "Spot it when: Find a pattern inside a text.",
              "section": "A",
              "items": [
                {
                  "id": 28,
                  "note": "KMP / pattern matching"
                }
              ]
            },
            {
              "name": "Multi-pattern must-dos",
              "hint": "Spot it when: Sliding window plus frequency counting. Start these once the sliding window problems above feel comfortable.",
              "section": "A",
              "items": [
                {
                  "id": 438,
                  "must": true
                },
                {
                  "id": 567,
                  "must": true
                }
              ]
            },
            {
              "name": "Extra implementation & warm-ups",
              "hint": "Why it can wait: Parsing and simple loops. The ideas are covered by Section A.",
              "section": "B",
              "items": [
                {
                  "id": 168
                },
                {
                  "id": 171
                },
                {
                  "id": 482
                },
                {
                  "id": 709
                },
                {
                  "id": 953
                },
                {
                  "id": 1071
                },
                {
                  "id": 1417
                },
                {
                  "id": 1704
                },
                {
                  "id": 2129
                },
                {
                  "id": 6
                },
                {
                  "id": 12
                },
                {
                  "id": 38
                },
                {
                  "id": 68
                },
                {
                  "id": 273
                }
              ]
            },
            {
              "name": "Two pointers extras",
              "hint": "Why it can wait: Variations of the Section A problems.",
              "section": "B",
              "items": [
                {
                  "id": 541
                },
                {
                  "id": 917
                },
                {
                  "id": 1332
                },
                {
                  "id": 2000
                },
                {
                  "id": 2108
                }
              ]
            },
            {
              "name": "Sliding window extras",
              "hint": "Why it can wait: More practice, plus one Premium problem.",
              "section": "B",
              "items": [
                {
                  "id": 340
                },
                {
                  "id": 395
                },
                {
                  "id": 1208
                },
                {
                  "id": 1358
                },
                {
                  "id": 2024
                }
              ]
            },
            {
              "name": "Hashing extras",
              "hint": "Why it can wait: More counting practice.",
              "section": "B",
              "items": [
                {
                  "id": 819
                },
                {
                  "id": 884
                },
                {
                  "id": 1160
                },
                {
                  "id": 1624
                },
                {
                  "id": 2085
                },
                {
                  "id": 1347
                }
              ]
            },
            {
              "name": "Prefix sum / difference array on strings",
              "hint": "Why it can wait: Range shifts, rarely asked early.",
              "section": "B",
              "items": [
                {
                  "id": 848
                },
                {
                  "id": 2381
                }
              ]
            },
            {
              "name": "Greedy extras",
              "hint": "Why it can wait: Heap-flavoured greedy and a balance problem.",
              "section": "B",
              "items": [
                {
                  "id": 1405
                },
                {
                  "id": 1963
                }
              ]
            },
            {
              "name": "String matching (KMP / rolling hash)",
              "hint": "Why it can wait: A specialised technique. No later PDF repeats it.",
              "section": "B",
              "items": [
                {
                  "id": 459,
                  "note": "KMP / pattern matching"
                },
                {
                  "id": 796,
                  "note": "KMP / pattern matching"
                },
                {
                  "id": 187
                },
                {
                  "id": 686,
                  "note": "KMP / pattern matching"
                },
                {
                  "id": 1392,
                  "note": "KMP / pattern matching"
                }
              ]
            },
            {
              "name": "Trie",
              "hint": "Why it can wait: Best done after PDF 3 (trees), because a trie is a tree of characters. No later PDF repeats it.",
              "section": "B",
              "items": [
                {
                  "id": 208
                },
                {
                  "id": 211
                },
                {
                  "id": 648
                },
                {
                  "id": 1268
                },
                {
                  "id": 212
                }
              ]
            },
            {
              "name": "Multi-pattern (second pass)",
              "hint": "Why it can wait: Hard or combined problems. Do them after finishing the rest of the PDFs.",
              "section": "B",
              "items": [
                {
                  "id": 1371
                },
                {
                  "id": 30
                },
                {
                  "id": 76
                },
                {
                  "id": 214,
                  "note": "KMP / pattern matching"
                },
                {
                  "id": 1044,
                  "note": "Rolling hash"
                }
              ]
            },
            {
              "name": "Checkpoint problems",
              "hint": "Solve these without looking at a solution. Then check the skills below.",
              "section": "C",
              "items": [
                {
                  "id": 14
                },
                {
                  "id": 242
                },
                {
                  "id": 387
                },
                {
                  "id": 383
                },
                {
                  "id": 125
                },
                {
                  "id": 344
                },
                {
                  "id": 392
                },
                {
                  "id": 49
                },
                {
                  "id": 3
                },
                {
                  "id": 424
                },
                {
                  "id": 567
                },
                {
                  "id": 5,
                  "note": "Manacher / expand around centre"
                },
                {
                  "id": 28,
                  "note": "KMP / pattern matching"
                }
              ]
            },
            {
              "name": "Sheet 2, Stack: Bracket matching",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 20
                },
                {
                  "id": 1021
                },
                {
                  "id": 1047
                },
                {
                  "id": 1544
                },
                {
                  "id": 678
                },
                {
                  "id": 856
                },
                {
                  "id": 921
                },
                {
                  "id": 1190
                },
                {
                  "id": 1249
                },
                {
                  "id": 2390
                },
                {
                  "id": 32
                }
              ]
            },
            {
              "name": "Sheet 2, Stack: Expression evaluation",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 71
                },
                {
                  "id": 150
                },
                {
                  "id": 227
                },
                {
                  "id": 394
                },
                {
                  "id": 224
                }
              ]
            },
            {
              "name": "Sheet 2, Stack: Monotonic stack",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 316
                },
                {
                  "id": 402
                },
                {
                  "id": 1081
                }
              ]
            },
            {
              "name": "Sheet 3, Backtracking: String backtracking",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 17
                },
                {
                  "id": 22
                },
                {
                  "id": 93
                },
                {
                  "id": 131
                },
                {
                  "id": 784
                }
              ]
            },
            {
              "name": "Sheet 4, Dynamic programming",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 72
                },
                {
                  "id": 91
                },
                {
                  "id": 97
                },
                {
                  "id": 139
                },
                {
                  "id": 516
                },
                {
                  "id": 583
                },
                {
                  "id": 712
                },
                {
                  "id": 1143,
                  "note": "String DP"
                },
                {
                  "id": 10
                },
                {
                  "id": 44
                },
                {
                  "id": 115
                },
                {
                  "id": 132
                },
                {
                  "id": 1312
                }
              ]
            },
            {
              "name": "Sheet 4, Heap",
              "hint": "",
              "section": "D",
              "items": [
                {
                  "id": 451
                },
                {
                  "id": 692
                },
                {
                  "id": 767
                }
              ]
            }
          ],
          "skills": [
            "I can use two pointers to reverse, compare and check palindromes.",
            "I can count characters with a frequency array of size 26.",
            "I can write a variable sliding window with a count or frequency array.",
            "I can expand around the centre to find palindromic substrings.",
            "I use StringBuilder when building a string in a loop."
          ]
        }
      ],
      "guide": [
        [
          "Getting started",
          "Work through the core patterns in A first. B gives you more practice, C checks your understanding, and D points to problems that use later topics. Repeated problems share one check mark."
        ],
        [
          "How to use the checkpoints",
          "Try the checkpoint problems without looking at a solution. When you can do most of them and explain the techniques, move to sheet 2 and keep the rest for revision."
        ],
        [
          "When to revisit Trie",
          "After the trees in sheet 3, try Trie under Strings in section B."
        ]
      ]
    },
    {
      "name": "Linked Lists, Stacks & Queues",
      "pdf": "leetcode_pdf2_linkedlist_stack_queue_updated.pdf",
      "topics": [
        {
          "name": "Linked list",
          "patterns": [
            {
              "name": "Basics & traversal",
              "hint": "Spot it when: Walk the list, build or trim it, carry digits, split into parts.",
              "section": "",
              "items": [
                {
                  "id": 83
                },
                {
                  "id": 203
                },
                {
                  "id": 1290
                },
                {
                  "id": 2,
                  "must": true
                },
                {
                  "id": 237
                },
                {
                  "id": 369
                },
                {
                  "id": 445
                },
                {
                  "id": 725
                },
                {
                  "id": 1669
                },
                {
                  "id": 2181
                }
              ]
            },
            {
              "name": "Reversal",
              "hint": "Spot it when: Reverse the whole list, a part of it, or groups of k. Know the 3-pointer loop cold.",
              "section": "",
              "items": [
                {
                  "id": 206,
                  "must": true
                },
                {
                  "id": 24,
                  "must": true
                },
                {
                  "id": 92,
                  "must": true
                },
                {
                  "id": 25,
                  "must": true
                }
              ]
            },
            {
              "name": "Slow/fast & gap pointers",
              "hint": "Spot it when: Middle, cycle, k-th from end, or two lists of different lengths.",
              "section": "",
              "items": [
                {
                  "id": 141,
                  "must": true
                },
                {
                  "id": 160,
                  "must": true
                },
                {
                  "id": 876,
                  "must": true
                },
                {
                  "id": 19,
                  "must": true
                },
                {
                  "id": 142,
                  "must": true
                },
                {
                  "id": 2095
                }
              ]
            },
            {
              "name": "Rewiring & partitioning (dummy node)",
              "hint": "Spot it when: Move nodes between sub-lists, delete in place. A dummy head avoids edge cases.",
              "section": "",
              "items": [
                {
                  "id": 61,
                  "must": true
                },
                {
                  "id": 82
                },
                {
                  "id": 86,
                  "must": true
                },
                {
                  "id": 328,
                  "must": true
                },
                {
                  "id": 1721
                }
              ]
            },
            {
              "name": "Merge & sort",
              "hint": "Spot it when: Merge two sorted lists, then extend to merge sort and k lists.",
              "section": "",
              "items": [
                {
                  "id": 21,
                  "must": true
                },
                {
                  "id": 147
                },
                {
                  "id": 148,
                  "must": true
                },
                {
                  "id": 23,
                  "must": true
                }
              ]
            },
            {
              "name": "Doubly / circular linked list & design",
              "hint": "Spot it when: Prev and next pointers, O(1) insert/delete at both ends or in the middle.",
              "section": "",
              "items": [
                {
                  "id": 430
                },
                {
                  "id": 707
                },
                {
                  "id": 708
                },
                {
                  "id": 1472
                },
                {
                  "id": 2296
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These combine two or three linked-list ideas, or a linked list with another structure.",
              "section": "",
              "items": [
                {
                  "id": 138,
                  "note": "Hashing / node interleaving"
                },
                {
                  "id": 143,
                  "note": "Slow/fast pointers + Reversal + Merge"
                },
                {
                  "id": 146,
                  "note": "Hashing + Doubly linked list"
                },
                {
                  "id": 234,
                  "note": "Slow/fast pointers + Reversal"
                },
                {
                  "id": 460,
                  "note": "Hashing + Doubly linked list (frequency buckets)"
                },
                {
                  "id": 1171,
                  "note": "Prefix sum + Hashing"
                },
                {
                  "id": 2130,
                  "note": "Slow/fast pointers + Reversal"
                }
              ]
            }
          ]
        },
        {
          "name": "Stack",
          "patterns": [
            {
              "name": "Stack basics & implementation",
              "hint": "Spot it when: Build a stack/queue from the other, or add an O(1) extra operation.",
              "section": "",
              "items": [
                {
                  "id": 225,
                  "must": true
                },
                {
                  "id": 232,
                  "must": true
                },
                {
                  "id": 682
                },
                {
                  "id": 155,
                  "must": true
                },
                {
                  "id": 1381
                }
              ]
            },
            {
              "name": "Bracket matching & cancelling adjacent items",
              "hint": "Spot it when: Most recent unmatched thing decides the next step.",
              "section": "",
              "items": [
                {
                  "id": 20,
                  "must": true
                },
                {
                  "id": 1021
                },
                {
                  "id": 1047
                },
                {
                  "id": 1544
                },
                {
                  "id": 678
                },
                {
                  "id": 856
                },
                {
                  "id": 921
                },
                {
                  "id": 1190
                },
                {
                  "id": 1249
                },
                {
                  "id": 2390
                },
                {
                  "id": 32
                }
              ]
            },
            {
              "name": "Expression evaluation & nested parsing",
              "hint": "Spot it when: Operators, operands, nested brackets, paths.",
              "section": "",
              "items": [
                {
                  "id": 71
                },
                {
                  "id": 150,
                  "must": true
                },
                {
                  "id": 227,
                  "must": true
                },
                {
                  "id": 394,
                  "must": true
                },
                {
                  "id": 224
                }
              ]
            },
            {
              "name": "Monotonic stack",
              "hint": "Spot it when: Next greater / next smaller, spans, histograms, greedy digit removal.",
              "section": "",
              "items": [
                {
                  "id": 496,
                  "must": true
                },
                {
                  "id": 1475
                },
                {
                  "id": 316
                },
                {
                  "id": 402
                },
                {
                  "id": 456
                },
                {
                  "id": 503
                },
                {
                  "id": 735,
                  "must": true
                },
                {
                  "id": 739,
                  "must": true
                },
                {
                  "id": 901
                },
                {
                  "id": 907
                },
                {
                  "id": 1081
                },
                {
                  "id": 84,
                  "must": true
                }
              ]
            },
            {
              "name": "Stack as simulation / validation",
              "hint": "Spot it when: Check a push/pop order, or unwind nested structures with an explicit stack.",
              "section": "",
              "items": [
                {
                  "id": 341
                },
                {
                  "id": 946
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These pair a stack with another structure or technique.",
              "section": "",
              "items": [
                {
                  "id": 42,
                  "note": "Monotonic stack / Two pointers / Prefix-suffix"
                },
                {
                  "id": 85,
                  "note": "Monotonic stack + DP (histogram per row)"
                },
                {
                  "id": 895,
                  "note": "Stack + Hashing (frequency to stack map)"
                },
                {
                  "id": 1019,
                  "note": "Monotonic stack + Linked list"
                }
              ]
            }
          ]
        },
        {
          "name": "Queue & deque",
          "patterns": [
            {
              "name": "Queue basics & simulation",
              "hint": "Spot it when: Process in arrival order, rotate, or eliminate from a circle.",
              "section": "",
              "items": [
                {
                  "id": 346
                },
                {
                  "id": 933,
                  "must": true
                },
                {
                  "id": 1700
                },
                {
                  "id": 2073
                },
                {
                  "id": 362
                },
                {
                  "id": 649
                },
                {
                  "id": 950
                },
                {
                  "id": 1823
                }
              ]
            },
            {
              "name": "Circular queue & deque design",
              "hint": "Spot it when: Array-backed ring buffer, or a deque with front/middle/back operations.",
              "section": "",
              "items": [
                {
                  "id": 622,
                  "must": true
                },
                {
                  "id": 641,
                  "must": true
                },
                {
                  "id": 1670
                }
              ]
            },
            {
              "name": "Monotonic deque (sliding window max/min)",
              "hint": "Spot it when: Window max or min in O(n): keep a deque of candidates in sorted order.",
              "section": "",
              "items": [
                {
                  "id": 1438,
                  "must": true
                },
                {
                  "id": 239,
                  "must": true
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These pair a deque with prefix sums or a sliding window.",
              "section": "",
              "items": [
                {
                  "id": 862,
                  "note": "Prefix sum + Monotonic deque"
                },
                {
                  "id": 2398,
                  "note": "Sliding window + Prefix sum + Monotonic deque"
                }
              ]
            }
          ]
        },
        {
          "name": "Later practice",
          "patterns": [
            {
              "name": "Sheet 3 (Trees)",
              "hint": "",
              "section": "",
              "items": [
                {
                  "id": 94,
                  "note": "Iterative traversals & N-ary trees"
                },
                {
                  "id": 144,
                  "note": "Iterative traversals & N-ary trees"
                },
                {
                  "id": 102,
                  "note": "Level-order traversal (BFS)"
                },
                {
                  "id": 173,
                  "note": "Binary search tree (BST)"
                }
              ]
            },
            {
              "name": "Sheet 4 (Graphs)",
              "hint": "",
              "section": "",
              "items": [
                {
                  "id": 733,
                  "note": "Grid flood fill (DFS / BFS)"
                },
                {
                  "id": 200,
                  "note": "Grid flood fill (DFS / BFS)"
                },
                {
                  "id": 994,
                  "note": "BFS: shortest path & multi-source"
                },
                {
                  "id": 542,
                  "note": "BFS: shortest path & multi-source"
                },
                {
                  "id": 1091,
                  "note": "BFS: shortest path & multi-source"
                },
                {
                  "id": 752,
                  "note": "BFS: shortest path & multi-source"
                },
                {
                  "id": 127,
                  "note": "Multi-pattern block"
                }
              ]
            },
            {
              "name": "Practice after trees and DP",
              "hint": "",
              "section": "",
              "items": [
                {
                  "id": 109,
                  "note": "Do after PDF 3 (trees). Needs slow/fast pointers and tree recursion."
                },
                {
                  "id": 1696,
                  "note": "Do after PDF 4 (DP). Needs DP and a monotonic deque."
                },
                {
                  "id": 1425,
                  "note": "Do after PDF 4 (DP). Needs DP and a monotonic deque."
                }
              ]
            }
          ]
        }
      ],
      "guide": [
        [
          "Linked lists",
          "• Dummy node: point a fake head at the real head so deleting or inserting at the front needs no special case. • Reversal loop: keep prev, curr, next. Save next, flip curr.next to prev, then move both forward. • Slow/fast: fast moves 2 steps, slow moves 1. Slow ends at the middle, and they meet if there is a cycle. • Gap pointers: move one pointer n steps ahead, then walk both together to reach the n-th from the end. • Doubly linked list: every insert or delete updates four links (two on each side). Draw it before coding."
        ],
        [
          "Stacks",
          "• Use it when the most recent unfinished thing matters: brackets, undo, nested structures. • Monotonic stack: keep the stack sorted. Pop while the new element breaks the order, and each pop answers a 'next greater/smaller' question."
        ],
        [
          "Queues and deques",
          "• Queue means first come, first served: simulation and design problems. • Deque allows push and pop at both ends. Monotonic deque keeps window max or min in O(n). • In Java, prefer ArrayDeque for both stack and queue. Stack and LinkedList are slower or outdated choices."
        ]
      ]
    },
    {
      "name": "Recursion, Trees & Backtracking",
      "pdf": "leetcode_pdf3_recursion_trees_backtracking_updated.pdf",
      "topics": [
        {
          "name": "Recursion",
          "patterns": [
            {
              "name": "Recursion basics",
              "hint": "Spot it when: Problem shrinks to a smaller copy of itself, with a clear base case.",
              "section": "",
              "items": [
                {
                  "id": 70,
                  "must": true
                },
                {
                  "id": 231
                },
                {
                  "id": 326
                },
                {
                  "id": 342
                },
                {
                  "id": 509,
                  "must": true
                },
                {
                  "id": 1137
                },
                {
                  "id": 50,
                  "must": true
                },
                {
                  "id": 241
                },
                {
                  "id": 779
                },
                {
                  "id": 1545
                },
                {
                  "id": 1922
                }
              ]
            }
          ]
        },
        {
          "name": "Binary trees & BST",
          "patterns": [
            {
              "name": "DFS basics (compare, flip, count)",
              "hint": "Spot it when: Visit every node; answer from left and right subtrees.",
              "section": "",
              "items": [
                {
                  "id": 100,
                  "must": true
                },
                {
                  "id": 101,
                  "must": true
                },
                {
                  "id": 104,
                  "must": true
                },
                {
                  "id": 111
                },
                {
                  "id": 222
                },
                {
                  "id": 226,
                  "must": true
                },
                {
                  "id": 404
                },
                {
                  "id": 563
                },
                {
                  "id": 572
                },
                {
                  "id": 617
                },
                {
                  "id": 872
                },
                {
                  "id": 965
                },
                {
                  "id": 1379
                },
                {
                  "id": 2331
                }
              ]
            },
            {
              "name": "Root-to-leaf paths & sums (top-down DFS)",
              "hint": "Spot it when: Pass information down the tree as you go.",
              "section": "",
              "items": [
                {
                  "id": 112,
                  "must": true
                },
                {
                  "id": 257
                },
                {
                  "id": 129,
                  "must": true
                },
                {
                  "id": 1448,
                  "must": true
                }
              ]
            },
            {
              "name": "Bottom-up DFS (return info to the parent)",
              "hint": "Spot it when: Each node returns something (height, sum, coins) and updates a global answer.",
              "section": "",
              "items": [
                {
                  "id": 110,
                  "must": true
                },
                {
                  "id": 543,
                  "must": true
                },
                {
                  "id": 865
                },
                {
                  "id": 979,
                  "note": "Tree DP"
                },
                {
                  "id": 1123
                },
                {
                  "id": 1325
                },
                {
                  "id": 124,
                  "must": true,
                  "note": "Tree DP"
                }
              ]
            },
            {
              "name": "Level-order traversal (BFS)",
              "hint": "Spot it when: Anything 'by level', 'right side', 'shortest depth'.",
              "section": "",
              "items": [
                {
                  "id": 637
                },
                {
                  "id": 993
                },
                {
                  "id": 102,
                  "must": true
                },
                {
                  "id": 103,
                  "must": true
                },
                {
                  "id": 107
                },
                {
                  "id": 116,
                  "must": true
                },
                {
                  "id": 117
                },
                {
                  "id": 199,
                  "must": true
                },
                {
                  "id": 429
                },
                {
                  "id": 513
                },
                {
                  "id": 515
                },
                {
                  "id": 958
                },
                {
                  "id": 1161
                },
                {
                  "id": 2415
                }
              ]
            },
            {
              "name": "Iterative traversals & N-ary trees",
              "hint": "Spot it when: Use an explicit stack instead of recursion; children as a list.",
              "section": "",
              "items": [
                {
                  "id": 94,
                  "must": true
                },
                {
                  "id": 144,
                  "must": true
                },
                {
                  "id": 145,
                  "must": true
                },
                {
                  "id": 559
                },
                {
                  "id": 589
                },
                {
                  "id": 590
                }
              ]
            },
            {
              "name": "Lowest common ancestor & tree paths",
              "hint": "Spot it when: Find where two nodes meet, or the route between them.",
              "section": "",
              "items": [
                {
                  "id": 236,
                  "must": true
                },
                {
                  "id": 2096
                }
              ]
            },
            {
              "name": "Construct & restructure trees",
              "hint": "Spot it when: Build from arrays or traversals, or rewire an existing tree.",
              "section": "",
              "items": [
                {
                  "id": 108,
                  "must": true
                },
                {
                  "id": 114,
                  "must": true
                },
                {
                  "id": 654
                },
                {
                  "id": 889
                },
                {
                  "id": 1008
                }
              ]
            },
            {
              "name": "Binary search tree (BST)",
              "hint": "Spot it when: Inorder gives sorted order. Left is smaller, right is larger.",
              "section": "",
              "items": [
                {
                  "id": 501
                },
                {
                  "id": 530
                },
                {
                  "id": 653
                },
                {
                  "id": 700,
                  "must": true
                },
                {
                  "id": 783
                },
                {
                  "id": 938
                },
                {
                  "id": 98,
                  "must": true
                },
                {
                  "id": 173
                },
                {
                  "id": 230,
                  "must": true
                },
                {
                  "id": 235,
                  "must": true
                },
                {
                  "id": 450,
                  "must": true
                },
                {
                  "id": 538
                },
                {
                  "id": 669
                },
                {
                  "id": 701,
                  "must": true
                },
                {
                  "id": 1038
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These combine a tree walk with hashing, BFS or string handling. Convert Sorted List to BST needs the linked list work from PDF 2 first.",
              "section": "",
              "items": [
                {
                  "id": 99,
                  "note": "Inorder traversal + Two pointers / swap detection"
                },
                {
                  "id": 105,
                  "note": "Recursion + Hashing (index map)"
                },
                {
                  "id": 106,
                  "note": "Recursion + Hashing (index map)"
                },
                {
                  "id": 109,
                  "note": "Slow/fast pointers on a linked list (PDF 2 first) + Tree recursion"
                },
                {
                  "id": 297,
                  "note": "BFS/DFS + String encoding"
                },
                {
                  "id": 437,
                  "note": "DFS + Prefix sum + Hashing"
                },
                {
                  "id": 449,
                  "note": "BST property + String encoding"
                },
                {
                  "id": 652,
                  "note": "DFS + Hashing (serialisation)"
                },
                {
                  "id": 662,
                  "note": "BFS + Index arithmetic"
                },
                {
                  "id": 863,
                  "note": "DFS (parent map) + BFS"
                },
                {
                  "id": 987,
                  "note": "BFS/DFS + Hashing + Sorting"
                },
                {
                  "id": 1110,
                  "note": "DFS + Hashing (set)"
                }
              ]
            }
          ]
        },
        {
          "name": "Backtracking",
          "patterns": [
            {
              "name": "Subsets (include / exclude)",
              "hint": "Spot it when: Every subset, or every selection of items.",
              "section": "",
              "items": [
                {
                  "id": 401
                },
                {
                  "id": 78,
                  "must": true
                },
                {
                  "id": 90,
                  "must": true
                },
                {
                  "id": 1079
                }
              ]
            },
            {
              "name": "Permutations",
              "hint": "Spot it when: Order matters. Track which items are used.",
              "section": "",
              "items": [
                {
                  "id": 46,
                  "must": true
                },
                {
                  "id": 47,
                  "must": true
                },
                {
                  "id": 526
                }
              ]
            },
            {
              "name": "Combinations & combination sum",
              "hint": "Spot it when: Order does not matter. Use a start index so you never go back.",
              "section": "",
              "items": [
                {
                  "id": 39,
                  "must": true
                },
                {
                  "id": 40,
                  "must": true
                },
                {
                  "id": 77,
                  "must": true
                },
                {
                  "id": 216
                }
              ]
            },
            {
              "name": "String backtracking",
              "hint": "Spot it when: Build a string character by character, or cut it into pieces.",
              "section": "",
              "items": [
                {
                  "id": 17,
                  "must": true
                },
                {
                  "id": 22,
                  "must": true
                },
                {
                  "id": 93
                },
                {
                  "id": 131,
                  "must": true
                },
                {
                  "id": 784
                },
                {
                  "id": 1415
                }
              ]
            },
            {
              "name": "Grid search",
              "hint": "Spot it when: Walk a grid, mark visited, un-mark on the way back.",
              "section": "",
              "items": [
                {
                  "id": 79,
                  "must": true
                },
                {
                  "id": 1219
                },
                {
                  "id": 980
                }
              ]
            },
            {
              "name": "Constraint solving",
              "hint": "Spot it when: Place items so no rule breaks, and undo when stuck.",
              "section": "",
              "items": [
                {
                  "id": 37
                },
                {
                  "id": 51,
                  "must": true
                },
                {
                  "id": 52
                }
              ]
            },
            {
              "name": "Partition into groups",
              "hint": "Spot it when: Split items into k groups with an equal target.",
              "section": "",
              "items": [
                {
                  "id": 473
                },
                {
                  "id": 698
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These pair backtracking with a tree walk, a bitmask or arithmetic.",
              "section": "",
              "items": [
                {
                  "id": 113,
                  "note": "Tree DFS + Backtracking"
                },
                {
                  "id": 282,
                  "note": "Backtracking + Arithmetic with running value"
                },
                {
                  "id": 1239,
                  "note": "Backtracking + Bitmask"
                }
              ]
            }
          ]
        },
        {
          "name": "Later practice",
          "patterns": [
            {
              "name": "After DP or graphs",
              "hint": "Come back after the corresponding topics in sheet 4.",
              "section": "",
              "items": [
                {
                  "id": 337,
                  "note": "Tree + DP. After DP (PDF 4). Return two values per node: best if robbed, best if skipped."
                },
                {
                  "id": 968,
                  "note": "Tree + DP / Greedy. After DP (PDF 4). Each node has three states: has camera, is covered, needs cover."
                },
                {
                  "id": 494,
                  "note": "Backtracking + DP. Backtracking works first, but the real solution is DP. It is also in PDF 4, 0/1 knapsack group."
                },
                {
                  "id": 140,
                  "note": "Backtracking + DP (memoisation). After DP (PDF 4), once Word Break (139) is done."
                },
                {
                  "id": 797,
                  "note": "Graph DFS + Backtracking. After graph basics (PDF 4). The graph is given as a list, so it is light, and you can try it earlier if you like."
                }
              ]
            }
          ]
        }
      ],
      "guide": [
        [
          "Recursion",
          "Recursion: ask three questions. What is the base case? How does the problem shrink? If I trust the smaller answer, how do I build the full one?"
        ],
        [
          "Tree traversals",
          "• Preorder (node, left, right) passes info down. Postorder (left, right, node) returns info up. Inorder on a BST gives sorted order. • For BFS, take queue.size() at the start of each round to process exactly one level. • Many tree problems are the same recursion shape as the height function below, with a different value returned."
        ],
        [
          "Tree height",
          "int height(TreeNode node) {\n    if (node == null) {\n        return 0;\n    }\n\n     int leftHeight = height(node.left);\n     int rightHeight = height(node.right);\n\n     return 1 + Math.max(leftHeight, rightHeight);\n}",
          "java"
        ],
        [
          "Level-order traversal",
          "Queue<TreeNode> queue = new ArrayDeque<>();\nqueue.offer(root);\n\nwhile (!queue.isEmpty()) {\n    int levelSize = queue.size();\n\n     for (int i = 0; i < levelSize; i++) {\n         TreeNode node = queue.poll();\n\n          if (node.left != null) {\n              queue.offer(node.left);\n          }\n\n          if (node.right != null) {\n              queue.offer(node.right);\n          }\n     }\n}",
          "java"
        ],
        [
          "Backtracking",
          "Backtracking: choose, explore, un-choose. For duplicates, sort first and skip a value equal to the previous one at the same depth. When saving a result, copy the list, or later changes will corrupt it."
        ],
        [
          "Subsets",
          "void backtrack(int start, int[] nums, List<Integer> current, List<List<Integer>> result) {\n    result.add(new ArrayList<>(current));\n\n     for (int i = start; i < nums.length; i++) {\n         current.add(nums[i]);\n         backtrack(i + 1, nums, current, result);\n         current.remove(current.size() - 1);\n     }\n}",
          "java"
        ]
      ]
    },
    {
      "name": "Heaps, Graphs & Dynamic Programming",
      "pdf": "leetcode_heaps_graphs_dp_patterns.pdf",
      "topics": [
        {
          "name": "Heap / priority queue",
          "patterns": [
            {
              "name": "Heap basics & top-K",
              "hint": "Spot it when: Kth largest/smallest, 'k best', or 'always take the current max/min'.",
              "section": "",
              "items": [
                {
                  "id": 506
                },
                {
                  "id": 703,
                  "must": true
                },
                {
                  "id": 1046,
                  "must": true
                },
                {
                  "id": 1337
                },
                {
                  "id": 215,
                  "must": true
                },
                {
                  "id": 347,
                  "must": true
                },
                {
                  "id": 378
                },
                {
                  "id": 451
                },
                {
                  "id": 692
                },
                {
                  "id": 973,
                  "must": true
                },
                {
                  "id": 1962
                },
                {
                  "id": 2208
                }
              ]
            },
            {
              "name": "Greedy with a heap",
              "hint": "Spot it when: Repeatedly pick the best option available right now.",
              "section": "",
              "items": [
                {
                  "id": 621,
                  "must": true
                },
                {
                  "id": 767,
                  "must": true
                },
                {
                  "id": 1642
                },
                {
                  "id": 502
                }
              ]
            },
            {
              "name": "Two heaps (running median)",
              "hint": "Spot it when: Split the data into a small half and a large half.",
              "section": "",
              "items": [
                {
                  "id": 295,
                  "must": true
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These pair a heap with sorting, hashing or another structure.",
              "section": "",
              "items": [
                {
                  "id": 23,
                  "note": "Heap + Linked list"
                },
                {
                  "id": 355,
                  "note": "Hashing + Heap (merge k lists) + Design"
                },
                {
                  "id": 1834,
                  "note": "Sorting + Heap (simulation)"
                }
              ]
            }
          ]
        },
        {
          "name": "Graphs",
          "patterns": [
            {
              "name": "Graph basics (build and traverse)",
              "hint": "Spot it when: Edges given as pairs. Build an adjacency list, then BFS or DFS.",
              "section": "",
              "items": [
                {
                  "id": 997,
                  "must": true
                },
                {
                  "id": 1791
                },
                {
                  "id": 1971,
                  "must": true
                },
                {
                  "id": 133,
                  "must": true
                },
                {
                  "id": 547,
                  "must": true
                },
                {
                  "id": 841,
                  "must": true
                },
                {
                  "id": 1557
                }
              ]
            },
            {
              "name": "Grid flood fill (DFS / BFS)",
              "hint": "Spot it when: Connected regions in a grid: islands, enclosed areas, perimeter.",
              "section": "",
              "items": [
                {
                  "id": 463
                },
                {
                  "id": 733,
                  "must": true
                },
                {
                  "id": 130,
                  "must": true
                },
                {
                  "id": 200,
                  "must": true
                },
                {
                  "id": 417,
                  "must": true
                },
                {
                  "id": 695,
                  "must": true
                },
                {
                  "id": 1020
                },
                {
                  "id": 1254
                }
              ]
            },
            {
              "name": "BFS: shortest path & multi-source",
              "hint": "Spot it when: Fewest steps in an unweighted grid, or levels spreading from several starts.",
              "section": "",
              "items": [
                {
                  "id": 433
                },
                {
                  "id": 542,
                  "must": true
                },
                {
                  "id": 752
                },
                {
                  "id": 909
                },
                {
                  "id": 994,
                  "must": true
                },
                {
                  "id": 1091,
                  "must": true
                },
                {
                  "id": 1129
                },
                {
                  "id": 1306
                }
              ]
            },
            {
              "name": "Union-Find (disjoint set)",
              "hint": "Spot it when: Merge groups, ask 'are these connected?', detect a cycle in an undirected graph.",
              "section": "",
              "items": [
                {
                  "id": 684,
                  "must": true
                },
                {
                  "id": 990
                },
                {
                  "id": 1319
                }
              ]
            },
            {
              "name": "Cycle detection & topological sort",
              "hint": "Spot it when: Dependencies, ordering, 'can all tasks be finished?'.",
              "section": "",
              "items": [
                {
                  "id": 207,
                  "must": true
                },
                {
                  "id": 210,
                  "must": true
                },
                {
                  "id": 310
                },
                {
                  "id": 802
                }
              ]
            },
            {
              "name": "Bipartite graphs (two colouring)",
              "hint": "Spot it when: Split into two groups with no conflict inside a group.",
              "section": "",
              "items": [
                {
                  "id": 785,
                  "must": true
                },
                {
                  "id": 886
                }
              ]
            },
            {
              "name": "Shortest path with weights (Dijkstra, Bellman-Ford)",
              "hint": "Spot it when: Cheapest route when edges have costs.",
              "section": "",
              "items": [
                {
                  "id": 743,
                  "must": true
                },
                {
                  "id": 787,
                  "must": true
                },
                {
                  "id": 1514
                },
                {
                  "id": 1631
                },
                {
                  "id": 778
                }
              ]
            },
            {
              "name": "All-pairs & other",
              "hint": "Spot it when: Smallest distances between every pair of nodes.",
              "section": "",
              "items": [
                {
                  "id": 1334
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These combine a graph idea with hashing, DP, sorting or a second traversal.",
              "section": "",
              "items": [
                {
                  "id": 127,
                  "note": "BFS on states + Hashing"
                },
                {
                  "id": 329,
                  "note": "Grid DFS + DP (memoisation)"
                },
                {
                  "id": 332,
                  "note": "DFS (Eulerian path) + Heap / Sorting"
                },
                {
                  "id": 399,
                  "note": "Graph (weighted) + DFS/BFS + Hashing"
                },
                {
                  "id": 721,
                  "note": "Union-Find + Hashing + Sorting"
                },
                {
                  "id": 934,
                  "note": "Grid DFS (find an island) + BFS (expand)"
                },
                {
                  "id": 1584,
                  "note": "Minimum spanning tree: Union-Find + Sorting / Heap"
                }
              ]
            }
          ]
        },
        {
          "name": "Dynamic programming",
          "patterns": [
            {
              "name": "1D DP: depends on the last few values",
              "hint": "Spot it when: Ways to reach i, or best at i, using i-1, i-2 and so on.",
              "section": "",
              "items": [
                {
                  "id": 70,
                  "must": true
                },
                {
                  "id": 509,
                  "must": true
                },
                {
                  "id": 746,
                  "must": true
                },
                {
                  "id": 1137
                },
                {
                  "id": 91,
                  "must": true
                },
                {
                  "id": 198,
                  "must": true
                },
                {
                  "id": 213,
                  "must": true
                },
                {
                  "id": 264
                },
                {
                  "id": 343
                },
                {
                  "id": 740,
                  "must": true
                },
                {
                  "id": 983
                }
              ]
            },
            {
              "name": "Subarray DP (Kadane-style)",
              "hint": "Spot it when: Best subarray ending at i, built from the best ending at i-1.",
              "section": "",
              "items": [
                {
                  "id": 152,
                  "must": true
                },
                {
                  "id": 376
                },
                {
                  "id": 413
                }
              ]
            },
            {
              "name": "Longest increasing subsequence family",
              "hint": "Spot it when: dp[i] = best chain ending at i, looking back at all j < i.",
              "section": "",
              "items": [
                {
                  "id": 300,
                  "must": true,
                  "note": "LIS"
                },
                {
                  "id": 368
                },
                {
                  "id": 646
                },
                {
                  "id": 673
                },
                {
                  "id": 1027
                },
                {
                  "id": 1048
                },
                {
                  "id": 1218
                }
              ]
            },
            {
              "name": "Unbounded knapsack (coin change)",
              "hint": "Spot it when: Items can be reused. dp[amount] built from smaller amounts.",
              "section": "",
              "items": [
                {
                  "id": 279,
                  "must": true
                },
                {
                  "id": 322,
                  "must": true
                },
                {
                  "id": 377
                },
                {
                  "id": 518,
                  "must": true
                }
              ]
            },
            {
              "name": "0/1 knapsack & subset sum",
              "hint": "Spot it when: Each item is used at most once. Include it or skip it.",
              "section": "",
              "items": [
                {
                  "id": 416,
                  "must": true
                },
                {
                  "id": 474
                },
                {
                  "id": 494,
                  "must": true
                },
                {
                  "id": 1049
                }
              ]
            },
            {
              "name": "Stock problems (state machine DP)",
              "hint": "Spot it when: Hold, sold, cooldown: a few states that change each day.",
              "section": "",
              "items": [
                {
                  "id": 309,
                  "must": true
                },
                {
                  "id": 714
                },
                {
                  "id": 123
                },
                {
                  "id": 188
                }
              ]
            },
            {
              "name": "Grid DP",
              "hint": "Spot it when: Moving right/down through a grid; dp[row][col] from its neighbours.",
              "section": "",
              "items": [
                {
                  "id": 62,
                  "must": true
                },
                {
                  "id": 63
                },
                {
                  "id": 64,
                  "must": true
                },
                {
                  "id": 120,
                  "must": true
                },
                {
                  "id": 221,
                  "must": true
                },
                {
                  "id": 931
                },
                {
                  "id": 1277
                },
                {
                  "id": 174
                }
              ]
            },
            {
              "name": "Two strings / two sequences",
              "hint": "Spot it when: dp[i][j] over prefixes of both strings.",
              "section": "",
              "items": [
                {
                  "id": 72,
                  "must": true
                },
                {
                  "id": 97
                },
                {
                  "id": 583
                },
                {
                  "id": 712
                },
                {
                  "id": 1035
                },
                {
                  "id": 1143,
                  "must": true,
                  "note": "String DP"
                },
                {
                  "id": 10
                },
                {
                  "id": 44
                },
                {
                  "id": 115
                }
              ]
            },
            {
              "name": "Palindromic DP",
              "hint": "Spot it when: dp[i][j] says whether (or how best) s[i..j] is a palindrome.",
              "section": "",
              "items": [
                {
                  "id": 5,
                  "must": true,
                  "note": "Manacher / expand around centre"
                },
                {
                  "id": 516
                },
                {
                  "id": 647,
                  "must": true,
                  "note": "Manacher / expand around centre"
                },
                {
                  "id": 132
                },
                {
                  "id": 1312
                }
              ]
            },
            {
              "name": "Interval & partition DP",
              "hint": "Spot it when: Try every split point; solve the left and right pieces.",
              "section": "",
              "items": [
                {
                  "id": 96
                },
                {
                  "id": 1039
                },
                {
                  "id": 312,
                  "note": "Interval DP"
                }
              ]
            },
            {
              "name": "Multi-pattern problems",
              "hint": "These pair DP with sorting, hashing or binary search.",
              "section": "",
              "items": [
                {
                  "id": 139,
                  "note": "DP + Hashing (word set) / Trie"
                },
                {
                  "id": 354,
                  "note": "Sorting + LIS + Binary search"
                },
                {
                  "id": 1235,
                  "note": "Sorting + DP + Binary search"
                }
              ]
            }
          ]
        }
      ],
      "guide": [
        [
          "Heaps",
          "Heap: use it when you keep needing the smallest or largest item of a changing collection. For top-K largest, keep a min-heap of size k, so the weakest of the best K sits on top and is easy to throw out."
        ],
        [
          "Top K",
          "PriorityQueue<Integer> minHeap = new PriorityQueue<>();\nPriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());\n\nminHeap.offer(5);  // add\nint smallest = minHeap.peek();  // look at the smallest, keep it\nint removed = minHeap.poll();  // remove and return the smallest\n\n// top-K largest: keep a MIN heap of size k\nfor (int i = 0; i < nums.length; i++) {\n    minHeap.offer(nums[i]);\n\n    if (minHeap.size() > k) {\n        minHeap.poll();\n    }\n}\n// minHeap.peek() is now the kth largest",
          "java"
        ],
        [
          "Graphs",
          "Graph: store it as an adjacency list. BFS (a queue) gives the fewest steps in an unweighted graph. DFS (recursion or a stack) is for 'is it connected' and 'explore everything'. Always keep a visited array, or you will loop forever."
        ],
        [
          "Adjacency list and BFS",
          "List<List<Integer>> graph = new ArrayList<>();\n\nfor (int i = 0; i < n; i++) {\n    graph.add(new ArrayList<>());\n}\n\nfor (int i = 0; i < edges.length; i++) {\n    int from = edges[i][0];\n    int to = edges[i][1];\n    graph.get(from).add(to);\n    graph.get(to).add(from);  // remove this line for a directed graph\n}\n\nboolean[] visited = new boolean[n];\nQueue<Integer> queue = new ArrayDeque<>();\nqueue.offer(start);\nvisited[start] = true;  // mark when you ADD to the queue\n\nwhile (!queue.isEmpty()) {\n    int node = queue.poll();\n\n     for (int i = 0; i < graph.get(node).size(); i++) {\n         int next = graph.get(node).get(i);\n\n          if (!visited[next]) {\n              visited[next] = true;\n              queue.offer(next);\n          }\n     }\n}",
          "java"
        ],
        [
          "Grid DFS",
          "int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\nvoid dfs(int[][] grid, int row, int col) {\n    if (row < 0 || col < 0 || row >= grid.length || col >= grid[0].length) {\n        return;\n    }\n\n     if (grid[row][col] != 1) {\n         return;\n     }\n\n     grid[row][col] = 2;  // mark as visited\n\n     for (int d = 0; d < 4; d++) {\n         dfs(grid, row + directions[d][0], col + directions[d][1]);\n     }\n}",
          "java"
        ],
        [
          "Union-Find",
          "Union-Find: merge groups and ask whether two items are in the same group. If an edge joins two nodes that already share a root, it closes a cycle."
        ],
        [
          "Union-Find",
          "int find(int[] parent, int x) {\n    if (parent[x] != x) {\n        parent[x] = find(parent, parent[x]);  // path compression\n    }\n\n     return parent[x];\n}\n\nvoid union(int[] parent, int a, int b) {\n    parent[find(parent, a)] = find(parent, b);\n}\n// start with parent[i] = i for every node",
          "java"
        ],
        [
          "Topological sort",
          "Topological sort (Kahn's algorithm): count each node's incoming edges, queue the ones with zero, remove them one by one and lower their neighbours' counts. If you process fewer nodes than exist, there is a cycle."
        ],
        [
          "Dijkstra",
          "Dijkstra: a min-heap of (distance, node). Pop the closest node, and relax its edges. It does not work with negative edge weights."
        ],
        [
          "Dynamic programming",
          "Dynamic programming: answer five questions before coding. What does dp[i] mean? What are the base cases? How does dp[i] come from smaller states? In what order do I fill it? Where is the final answer? Top-down (recursion with a memo) and bottom-up (a loop) give the same answer. Start with whichever is easier for you to think in."
        ],
        [
          "Climbing stairs",
          "// Climbing Stairs: ways[i] = ways to reach step i\nint[] ways = new int[n + 1];\nways[0] = 1;  // base cases\nways[1] = 1;\n\nfor (int i = 2; i <= n; i++) {\n    ways[i] = ways[i - 1] + ways[i - 2];  // transition\n}\n\nreturn ways[n];  // answer",
          "java"
        ]
      ]
    },
    {
      "name": "Extras & Advanced Topics",
      "pdf": "leetcode_pdf5_extras_advanced.pdf",
      "topics": [
        {
          "name": "Bit manipulation",
          "patterns": [
            {
              "name": "Counting & flipping bits",
              "hint": "Spot it when: Count the 1s, compare bits, complement, reverse.",
              "section": "",
              "items": [
                {
                  "id": 190
                },
                {
                  "id": 191,
                  "must": true
                },
                {
                  "id": 338,
                  "must": true
                },
                {
                  "id": 405
                },
                {
                  "id": 461,
                  "must": true
                },
                {
                  "id": 476
                },
                {
                  "id": 693
                },
                {
                  "id": 868
                },
                {
                  "id": 1009
                },
                {
                  "id": 1356
                },
                {
                  "id": 2220
                }
              ]
            },
            {
              "name": "XOR tricks",
              "hint": "Spot it when: Pairs cancel out: a ^ a = 0 and a ^ 0 = a. Find the odd one out.",
              "section": "",
              "items": [
                {
                  "id": 136,
                  "must": true
                },
                {
                  "id": 389
                },
                {
                  "id": 1486
                },
                {
                  "id": 1720
                },
                {
                  "id": 137,
                  "must": true
                },
                {
                  "id": 260,
                  "must": true
                }
              ]
            },
            {
              "name": "Masks, shifts & bit arithmetic",
              "hint": "Spot it when: Build or test numbers using &, |, ^, << and >>.",
              "section": "",
              "items": [
                {
                  "id": 29
                },
                {
                  "id": 89
                },
                {
                  "id": 201,
                  "must": true
                },
                {
                  "id": 318
                },
                {
                  "id": 371,
                  "must": true
                },
                {
                  "id": 1318
                },
                {
                  "id": 2429
                }
              ]
            },
            {
              "name": "Harder bit problems",
              "hint": "Spot it when: Combine bits with a trie or a recursive pattern.",
              "section": "",
              "items": [
                {
                  "id": 421,
                  "note": "Trie"
                },
                {
                  "id": 1611
                }
              ]
            }
          ]
        },
        {
          "name": "Basic maths & geometry",
          "patterns": [
            {
              "name": "Digits & number basics",
              "hint": "Spot it when: Loops with % 10 and / 10, and simple number properties.",
              "section": "",
              "items": [
                {
                  "id": 9,
                  "must": true
                },
                {
                  "id": 202,
                  "must": true
                },
                {
                  "id": 258
                },
                {
                  "id": 263
                },
                {
                  "id": 441
                },
                {
                  "id": 507
                },
                {
                  "id": 1523
                },
                {
                  "id": 2413
                },
                {
                  "id": 7,
                  "must": true
                }
              ]
            },
            {
              "name": "Square roots",
              "hint": "Spot it when: Binary search on the answer, or a loop up to the root.",
              "section": "",
              "items": [
                {
                  "id": 69,
                  "must": true
                },
                {
                  "id": 367
                }
              ]
            },
            {
              "name": "Primes, GCD & factors",
              "hint": "Spot it when: Sieve of Eratosthenes, Euclid's GCD, counting factors.",
              "section": "",
              "items": [
                {
                  "id": 1979
                },
                {
                  "id": 172,
                  "must": true
                },
                {
                  "id": 204,
                  "must": true
                },
                {
                  "id": 1010
                },
                {
                  "id": 2447
                }
              ]
            },
            {
              "name": "Minimum moves & the median",
              "hint": "Spot it when: Moving every number to one target: the target is a min or a median.",
              "section": "",
              "items": [
                {
                  "id": 453
                },
                {
                  "id": 462
                }
              ]
            },
            {
              "name": "Counting & combinatorics",
              "hint": "Spot it when: Count arrangements with a formula or a recurrence.",
              "section": "",
              "items": [
                {
                  "id": 60
                },
                {
                  "id": 1359
                }
              ]
            },
            {
              "name": "Geometry",
              "hint": "Spot it when: Points, lines and rectangles. Watch for integer overflow and division.",
              "section": "",
              "items": [
                {
                  "id": 836
                },
                {
                  "id": 1232
                },
                {
                  "id": 223
                },
                {
                  "id": 149
                }
              ]
            }
          ]
        },
        {
          "name": "Remaining DP topics",
          "patterns": [
            {
              "name": "Bitmask DP",
              "hint": "Spot it when: Small n (about 20 or fewer). A bitmask says which items are already used.",
              "section": "",
              "items": [
                {
                  "id": 464
                },
                {
                  "id": 1986
                },
                {
                  "id": 2305
                },
                {
                  "id": 847
                },
                {
                  "id": 1494
                },
                {
                  "id": 1879
                }
              ]
            },
            {
              "name": "Digit DP & counting numbers",
              "hint": "Spot it when: Count numbers up to N with a digit rule, one digit at a time.",
              "section": "",
              "items": [
                {
                  "id": 357
                },
                {
                  "id": 233
                },
                {
                  "id": 600
                },
                {
                  "id": 902
                }
              ]
            },
            {
              "name": "Game theory DP",
              "hint": "Spot it when: Two players, both play best. dp says who wins or the best score difference.",
              "section": "",
              "items": [
                {
                  "id": 292
                },
                {
                  "id": 375
                },
                {
                  "id": 486
                },
                {
                  "id": 877
                },
                {
                  "id": 1140
                },
                {
                  "id": 1406
                }
              ]
            },
            {
              "name": "Probability & expected value",
              "hint": "Spot it when: dp holds a chance instead of a count.",
              "section": "",
              "items": [
                {
                  "id": 688
                },
                {
                  "id": 808
                },
                {
                  "id": 837
                },
                {
                  "id": 1227
                }
              ]
            },
            {
              "name": "Counting paths and ways",
              "hint": "Spot it when: Number of ways to reach a state, usually taken modulo 10^9 + 7.",
              "section": "",
              "items": [
                {
                  "id": 576
                },
                {
                  "id": 790
                },
                {
                  "id": 1155
                },
                {
                  "id": 629
                },
                {
                  "id": 920
                },
                {
                  "id": 1269
                }
              ]
            },
            {
              "name": "More interval DP",
              "hint": "Spot it when: Try every split point. Harder cousins of Burst Balloons.",
              "section": "",
              "items": [
                {
                  "id": 1130
                },
                {
                  "id": 546
                },
                {
                  "id": 664
                },
                {
                  "id": 1000
                },
                {
                  "id": 1547
                }
              ]
            },
            {
              "name": "Partition DP & optimisation",
              "hint": "Spot it when: Split into k groups with minimum cost.",
              "section": "",
              "items": [
                {
                  "id": 887
                },
                {
                  "id": 1335
                },
                {
                  "id": 1478
                }
              ]
            }
          ]
        },
        {
          "name": "Advanced data structures",
          "patterns": [
            {
              "name": "Fenwick tree & segment tree",
              "hint": "Spot it when: Update a value and query a range, both in O(log n).",
              "section": "",
              "items": [
                {
                  "id": 307,
                  "must": true
                },
                {
                  "id": 218
                },
                {
                  "id": 315
                },
                {
                  "id": 327
                },
                {
                  "id": 493
                },
                {
                  "id": 699
                },
                {
                  "id": 732
                },
                {
                  "id": 850
                },
                {
                  "id": 1649
                },
                {
                  "id": 2407
                }
              ]
            },
            {
              "name": "TreeMap / TreeSet (Java's red-black tree)",
              "hint": "Spot it when: Sorted keys with floor, ceiling and range lookups in O(log n).",
              "section": "",
              "items": [
                {
                  "id": 729
                },
                {
                  "id": 731
                },
                {
                  "id": 855
                },
                {
                  "id": 981,
                  "must": true
                },
                {
                  "id": 1146
                },
                {
                  "id": 220
                },
                {
                  "id": 352
                },
                {
                  "id": 480
                },
                {
                  "id": 975
                }
              ]
            },
            {
              "name": "Hash map internals, skip list & design",
              "hint": "Spot it when: Build the structure yourself. 705 and 706 are good for explaining how HashMap works.",
              "section": "",
              "items": [
                {
                  "id": 705,
                  "must": true
                },
                {
                  "id": 706,
                  "must": true
                },
                {
                  "id": 1206
                }
              ]
            },
            {
              "name": "Randomised & sampling",
              "hint": "Spot it when: Shuffle, pick at random, reservoir sampling.",
              "section": "",
              "items": [
                {
                  "id": 380,
                  "must": true
                },
                {
                  "id": 382
                },
                {
                  "id": 384
                },
                {
                  "id": 398
                },
                {
                  "id": 528
                },
                {
                  "id": 381
                }
              ]
            },
            {
              "name": "Binary lifting",
              "hint": "Spot it when: Jump 2^k ancestors at a time.",
              "section": "",
              "items": [
                {
                  "id": 1483
                }
              ]
            }
          ]
        },
        {
          "name": "String algorithms",
          "patterns": [
            {
              "name": "Prefix function, Z-algorithm & palindromes",
              "hint": "Spot it when: KMP prefix function, Z-array, or Manacher.",
              "section": "",
              "items": [
                {
                  "id": 1668
                },
                {
                  "id": 1316
                },
                {
                  "id": 1960
                },
                {
                  "id": 2223
                }
              ]
            }
          ]
        }
      ],
      "guide": [
        [
          "Bit manipulation",
          "Bit manipulation: a number is a row of switches. Shift to move across them, and mask to test or change one. XOR cancels pairs, which is why it finds the single odd one out."
        ],
        [
          "Java bit tricks",
          "// Bit tricks (n is an int)\n(n >> i) & 1  // is bit i set?\nn | (1 << i)  // set bit i\nn & ~(1 << i)  // clear bit i\nn ^ (1 << i)  // flip bit i\nn & (n - 1)  // clear the lowest set bit\nn & -n  // keep only the lowest set bit\nn > 0 && (n & (n - 1)) == 0  // is n a power of two?\nInteger.bitCount(n)  // number of 1 bits",
          "java"
        ],
        [
          "Fenwick tree",
          "Fenwick tree: point update and prefix sum, both in O(log n). A range sum is query(r) minus query(l - 1). Use it when values change between queries, which a plain prefix sum cannot handle."
        ],
        [
          "Range queries",
          "class FenwickTree {\n    private int[] tree;\n\n     FenwickTree(int n) {\n         tree = new int[n + 1];  // positions are 1-based\n     }\n\n     void update(int index, int delta) {\n         while (index < tree.length) {\n             tree[index] += delta;\n             index += index & -index;  // jump to the next responsible slot\n         }\n     }\n\n     int query(int index) {  // sum of positions 1..index\n         int sum = 0;\n\n          while (index > 0) {\n              sum += tree[index];\n              index -= index & -index;  // drop the lowest set bit\n          }\n\n          return sum;\n     }\n}",
          "java"
        ],
        [
          "String matching",
          "KMP: the prefix function tells you how far to fall back after a mismatch, so you never re-read text. Rolling hash does the same job by comparing a hash of each window."
        ],
        [
          "KMP prefix function",
          "int[] buildPrefix(String pattern) {\n    int[] prefix = new int[pattern.length()];\n    int length = 0;\n\n     for (int i = 1; i < pattern.length(); i++) {\n         while (length > 0 && pattern.charAt(i) != pattern.charAt(length)) {\n             length = prefix[length - 1];  // fall back to a shorter match\n         }\n\n          if (pattern.charAt(i) == pattern.charAt(length)) {\n              length++;\n          }\n\n          prefix[i] = length;\n     }\n\n     return prefix;  // prefix[i] = longest border of pattern[0..i]\n}",
          "java"
        ],
        [
          "Bitmask DP",
          "Bitmask DP: when n is small, a mask records which items are used, and dp[mask] is the best value for that set."
        ],
        [
          "Bitmask DP",
          "int fullMask = (1 << n) - 1;\nint[] dp = new int[1 << n];\nArrays.fill(dp, Integer.MAX_VALUE);\ndp[0] = 0;  // nothing used yet\n\nfor (int mask = 0; mask <= fullMask; mask++) {\n    if (dp[mask] == Integer.MAX_VALUE) {\n        continue;\n    }\n\n     for (int item = 0; item < n; item++) {\n         if ((mask & (1 << item)) == 0) {  // item not used yet\n             int next = mask | (1 << item);\n             dp[next] = Math.min(dp[next], dp[mask] + cost(mask, item));\n         }\n     }\n}",
          "java"
        ]
      ],
      "theory": [
        [
          "Red-black tree",
          "Colour rules and rotations maintain balance. Java uses these trees in TreeMap and TreeSet."
        ],
        [
          "AVL tree",
          "Rotations keep the heights of child subtrees within one level of each other. Revisit LC 110 and 108 in sheet 3."
        ],
        [
          "B-tree / B+ tree",
          "Wide nodes reduce the number of disk reads in database indexes."
        ],
        [
          "Splay tree and treap",
          "Splay trees rotate accessed nodes toward the root. Treaps use random priorities to balance a search tree."
        ],
        [
          "Segment tree / Fenwick tree",
          "Both support range queries and updates. See Advanced data structures."
        ],
        [
          "Suffix array / suffix automaton",
          "These structures help index strings for efficient substring searches."
        ]
      ]
    }
  ],
  "problems": {
    "1": {
      "name": "Two Sum",
      "slug": "two-sum",
      "level": "Easy"
    },
    "2": {
      "name": "Add Two Numbers",
      "slug": "add-two-numbers",
      "level": "Medium"
    },
    "3": {
      "name": "Longest Substring Without Repeating Characters",
      "slug": "longest-substring-without-repeating-characters",
      "level": "Medium"
    },
    "4": {
      "name": "Median of Two Sorted Arrays",
      "slug": "median-of-two-sorted-arrays",
      "level": "Hard",
      "keywords": "binary search partition"
    },
    "5": {
      "name": "Longest Palindromic Substring",
      "slug": "longest-palindromic-substring",
      "level": "Medium"
    },
    "6": {
      "name": "Zigzag Conversion",
      "slug": "zigzag-conversion",
      "level": "Medium"
    },
    "7": {
      "name": "Reverse Integer",
      "slug": "reverse-integer",
      "level": "Medium"
    },
    "8": {
      "name": "String to Integer (atoi)",
      "slug": "string-to-integer-atoi",
      "level": "Medium"
    },
    "9": {
      "name": "Palindrome Number",
      "slug": "palindrome-number",
      "level": "Easy"
    },
    "10": {
      "name": "Regular Expression Matching",
      "slug": "regular-expression-matching",
      "level": "Hard"
    },
    "11": {
      "name": "Container With Most Water",
      "slug": "container-with-most-water",
      "level": "Medium"
    },
    "12": {
      "name": "Integer to Roman",
      "slug": "integer-to-roman",
      "level": "Medium"
    },
    "13": {
      "name": "Roman to Integer",
      "slug": "roman-to-integer",
      "level": "Easy"
    },
    "14": {
      "name": "Longest Common Prefix",
      "slug": "longest-common-prefix",
      "level": "Easy"
    },
    "15": {
      "name": "3Sum",
      "slug": "3sum",
      "level": "Medium",
      "keywords": "sorting two pointers"
    },
    "16": {
      "name": "3Sum Closest",
      "slug": "3sum-closest",
      "level": "Medium",
      "keywords": "sorting two pointers"
    },
    "17": {
      "name": "Letter Combinations of a Phone Number",
      "slug": "letter-combinations-of-a-phone-number",
      "level": "Medium"
    },
    "18": {
      "name": "4Sum",
      "slug": "4sum",
      "level": "Medium",
      "keywords": "sorting two pointers"
    },
    "19": {
      "name": "Remove Nth Node From End of List",
      "slug": "remove-nth-node-from-end-of-list",
      "level": "Medium"
    },
    "20": {
      "name": "Valid Parentheses",
      "slug": "valid-parentheses",
      "level": "Easy"
    },
    "21": {
      "name": "Merge Two Sorted Lists",
      "slug": "merge-two-sorted-lists",
      "level": "Easy"
    },
    "22": {
      "name": "Generate Parentheses",
      "slug": "generate-parentheses",
      "level": "Medium"
    },
    "23": {
      "name": "Merge k Sorted Lists",
      "slug": "merge-k-sorted-lists",
      "level": "Hard"
    },
    "24": {
      "name": "Swap Nodes in Pairs",
      "slug": "swap-nodes-in-pairs",
      "level": "Medium"
    },
    "25": {
      "name": "Reverse Nodes in k-Group",
      "slug": "reverse-nodes-in-k-group",
      "level": "Hard"
    },
    "26": {
      "name": "Remove Duplicates from Sorted Array",
      "slug": "remove-duplicates-from-sorted-array",
      "level": "Easy"
    },
    "27": {
      "name": "Remove Element",
      "slug": "remove-element",
      "level": "Easy"
    },
    "28": {
      "name": "Find the Index of the First Occurrence in a String",
      "slug": "find-the-index-of-the-first-occurrence-in-a-string",
      "level": "Easy"
    },
    "29": {
      "name": "Divide Two Integers",
      "slug": "divide-two-integers",
      "level": "Medium"
    },
    "30": {
      "name": "Substring with Concatenation of All Words",
      "slug": "substring-with-concatenation-of-all-words",
      "level": "Hard",
      "keywords": "sliding window hashing frequency"
    },
    "31": {
      "name": "Next Permutation",
      "slug": "next-permutation",
      "level": "Medium",
      "keywords": "reversal two pointers"
    },
    "32": {
      "name": "Longest Valid Parentheses",
      "slug": "longest-valid-parentheses",
      "level": "Hard"
    },
    "33": {
      "name": "Search in Rotated Sorted Array",
      "slug": "search-in-rotated-sorted-array",
      "level": "Medium"
    },
    "34": {
      "name": "Find First and Last Position of Element in Sorted Array",
      "slug": "find-first-and-last-position-of-element-in-sorted-array",
      "level": "Medium"
    },
    "35": {
      "name": "Search Insert Position",
      "slug": "search-insert-position",
      "level": "Easy"
    },
    "36": {
      "name": "Valid Sudoku",
      "slug": "valid-sudoku",
      "level": "Medium"
    },
    "37": {
      "name": "Sudoku Solver",
      "slug": "sudoku-solver",
      "level": "Hard"
    },
    "38": {
      "name": "Count and Say",
      "slug": "count-and-say",
      "level": "Medium"
    },
    "39": {
      "name": "Combination Sum",
      "slug": "combination-sum",
      "level": "Medium"
    },
    "40": {
      "name": "Combination Sum II",
      "slug": "combination-sum-ii",
      "level": "Medium"
    },
    "41": {
      "name": "First Missing Positive",
      "slug": "first-missing-positive",
      "level": "Hard"
    },
    "42": {
      "name": "Trapping Rain Water",
      "slug": "trapping-rain-water",
      "level": "Hard"
    },
    "43": {
      "name": "Multiply Strings",
      "slug": "multiply-strings",
      "level": "Medium"
    },
    "44": {
      "name": "Wildcard Matching",
      "slug": "wildcard-matching",
      "level": "Hard"
    },
    "45": {
      "name": "Jump Game II",
      "slug": "jump-game-ii",
      "level": "Medium"
    },
    "46": {
      "name": "Permutations",
      "slug": "permutations",
      "level": "Medium"
    },
    "47": {
      "name": "Permutations II",
      "slug": "permutations-ii",
      "level": "Medium"
    },
    "48": {
      "name": "Rotate Image",
      "slug": "rotate-image",
      "level": "Medium"
    },
    "49": {
      "name": "Group Anagrams",
      "slug": "group-anagrams",
      "level": "Medium"
    },
    "50": {
      "name": "Pow(x, n)",
      "slug": "powx-n",
      "level": "Medium"
    },
    "51": {
      "name": "N-Queens",
      "slug": "n-queens",
      "level": "Hard"
    },
    "52": {
      "name": "N-Queens II",
      "slug": "n-queens-ii",
      "level": "Hard"
    },
    "53": {
      "name": "Maximum Subarray",
      "slug": "maximum-subarray",
      "level": "Medium"
    },
    "54": {
      "name": "Spiral Matrix",
      "slug": "spiral-matrix",
      "level": "Medium"
    },
    "55": {
      "name": "Jump Game",
      "slug": "jump-game",
      "level": "Medium"
    },
    "56": {
      "name": "Merge Intervals",
      "slug": "merge-intervals",
      "level": "Medium"
    },
    "57": {
      "name": "Insert Interval",
      "slug": "insert-interval",
      "level": "Medium"
    },
    "58": {
      "name": "Length of Last Word",
      "slug": "length-of-last-word",
      "level": "Easy"
    },
    "59": {
      "name": "Spiral Matrix II",
      "slug": "spiral-matrix-ii",
      "level": "Medium"
    },
    "60": {
      "name": "Permutation Sequence",
      "slug": "permutation-sequence",
      "level": "Hard"
    },
    "61": {
      "name": "Rotate List",
      "slug": "rotate-list",
      "level": "Medium"
    },
    "62": {
      "name": "Unique Paths",
      "slug": "unique-paths",
      "level": "Medium"
    },
    "63": {
      "name": "Unique Paths II",
      "slug": "unique-paths-ii",
      "level": "Medium"
    },
    "64": {
      "name": "Minimum Path Sum",
      "slug": "minimum-path-sum",
      "level": "Medium"
    },
    "66": {
      "name": "Plus One",
      "slug": "plus-one",
      "level": "Easy"
    },
    "67": {
      "name": "Add Binary",
      "slug": "add-binary",
      "level": "Medium"
    },
    "68": {
      "name": "Text Justification",
      "slug": "text-justification",
      "level": "Hard"
    },
    "69": {
      "name": "Sqrt(x)",
      "slug": "sqrtx",
      "level": "Easy"
    },
    "70": {
      "name": "Climbing Stairs",
      "slug": "climbing-stairs",
      "level": "Easy"
    },
    "71": {
      "name": "Simplify Path",
      "slug": "simplify-path",
      "level": "Medium"
    },
    "72": {
      "name": "Edit Distance",
      "slug": "edit-distance",
      "level": "Medium"
    },
    "73": {
      "name": "Set Matrix Zeroes",
      "slug": "set-matrix-zeroes",
      "level": "Medium"
    },
    "74": {
      "name": "Search a 2D Matrix",
      "slug": "search-a-2d-matrix",
      "level": "Medium"
    },
    "75": {
      "name": "Sort Colors",
      "slug": "sort-colors",
      "level": "Medium"
    },
    "76": {
      "name": "Minimum Window Substring",
      "slug": "minimum-window-substring",
      "level": "Hard",
      "keywords": "sliding window hashing frequency"
    },
    "77": {
      "name": "Combinations",
      "slug": "combinations",
      "level": "Medium"
    },
    "78": {
      "name": "Subsets",
      "slug": "subsets",
      "level": "Medium"
    },
    "79": {
      "name": "Word Search",
      "slug": "word-search",
      "level": "Medium"
    },
    "80": {
      "name": "Remove Duplicates from Sorted Array II",
      "slug": "remove-duplicates-from-sorted-array-ii",
      "level": "Medium"
    },
    "81": {
      "name": "Search in Rotated Sorted Array II",
      "slug": "search-in-rotated-sorted-array-ii",
      "level": "Medium"
    },
    "82": {
      "name": "Remove Duplicates from Sorted List II",
      "slug": "remove-duplicates-from-sorted-list-ii",
      "level": "Medium"
    },
    "83": {
      "name": "Remove Duplicates from Sorted List",
      "slug": "remove-duplicates-from-sorted-list",
      "level": "Easy"
    },
    "84": {
      "name": "Largest Rectangle in Histogram",
      "slug": "largest-rectangle-in-histogram",
      "level": "Hard"
    },
    "85": {
      "name": "Maximal Rectangle",
      "slug": "maximal-rectangle",
      "level": "Hard"
    },
    "86": {
      "name": "Partition List",
      "slug": "partition-list",
      "level": "Medium"
    },
    "88": {
      "name": "Merge Sorted Array",
      "slug": "merge-sorted-array",
      "level": "Easy"
    },
    "89": {
      "name": "Gray Code",
      "slug": "gray-code",
      "level": "Medium"
    },
    "90": {
      "name": "Subsets II",
      "slug": "subsets-ii",
      "level": "Medium"
    },
    "91": {
      "name": "Decode Ways",
      "slug": "decode-ways",
      "level": "Medium"
    },
    "92": {
      "name": "Reverse Linked List II",
      "slug": "reverse-linked-list-ii",
      "level": "Medium"
    },
    "93": {
      "name": "Restore IP Addresses",
      "slug": "restore-ip-addresses",
      "level": "Medium"
    },
    "94": {
      "name": "Binary Tree Inorder Traversal",
      "slug": "binary-tree-inorder-traversal",
      "level": "Easy"
    },
    "96": {
      "name": "Unique Binary Search Trees",
      "slug": "unique-binary-search-trees",
      "level": "Medium"
    },
    "97": {
      "name": "Interleaving String",
      "slug": "interleaving-string",
      "level": "Medium"
    },
    "98": {
      "name": "Validate Binary Search Tree",
      "slug": "validate-binary-search-tree",
      "level": "Medium"
    },
    "99": {
      "name": "Recover Binary Search Tree",
      "slug": "recover-binary-search-tree",
      "level": "Medium"
    },
    "100": {
      "name": "Same Tree",
      "slug": "same-tree",
      "level": "Easy"
    },
    "101": {
      "name": "Symmetric Tree",
      "slug": "symmetric-tree",
      "level": "Easy"
    },
    "102": {
      "name": "Binary Tree Level Order Traversal",
      "slug": "binary-tree-level-order-traversal",
      "level": "Medium"
    },
    "103": {
      "name": "Binary Tree Zigzag Level Order Traversal",
      "slug": "binary-tree-zigzag-level-order-traversal",
      "level": "Medium"
    },
    "104": {
      "name": "Maximum Depth of Binary Tree",
      "slug": "maximum-depth-of-binary-tree",
      "level": "Easy"
    },
    "105": {
      "name": "Construct Binary Tree from Preorder and Inorder Traversal",
      "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
      "level": "Medium"
    },
    "106": {
      "name": "Construct Binary Tree from Inorder and Postorder Traversal",
      "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
      "level": "Medium"
    },
    "107": {
      "name": "Binary Tree Level Order Traversal II",
      "slug": "binary-tree-level-order-traversal-ii",
      "level": "Medium"
    },
    "108": {
      "name": "Convert Sorted Array to Binary Search Tree",
      "slug": "convert-sorted-array-to-binary-search-tree",
      "level": "Easy"
    },
    "109": {
      "name": "Convert Sorted List to Binary Search Tree",
      "slug": "convert-sorted-list-to-binary-search-tree",
      "level": "Medium"
    },
    "110": {
      "name": "Balanced Binary Tree",
      "slug": "balanced-binary-tree",
      "level": "Easy"
    },
    "111": {
      "name": "Minimum Depth of Binary Tree",
      "slug": "minimum-depth-of-binary-tree",
      "level": "Easy"
    },
    "112": {
      "name": "Path Sum",
      "slug": "path-sum",
      "level": "Easy"
    },
    "113": {
      "name": "Path Sum II",
      "slug": "path-sum-ii",
      "level": "Medium"
    },
    "114": {
      "name": "Flatten Binary Tree to Linked List",
      "slug": "flatten-binary-tree-to-linked-list",
      "level": "Medium"
    },
    "115": {
      "name": "Distinct Subsequences",
      "slug": "distinct-subsequences",
      "level": "Hard"
    },
    "116": {
      "name": "Populating Next Right Pointers in Each Node",
      "slug": "populating-next-right-pointers-in-each-node",
      "level": "Medium"
    },
    "117": {
      "name": "Populating Next Right Pointers in Each Node II",
      "slug": "populating-next-right-pointers-in-each-node-ii",
      "level": "Medium"
    },
    "118": {
      "name": "Pascal's Triangle",
      "slug": "pascals-triangle",
      "level": "Easy"
    },
    "119": {
      "name": "Pascal's Triangle II",
      "slug": "pascals-triangle-ii",
      "level": "Easy"
    },
    "120": {
      "name": "Triangle",
      "slug": "triangle",
      "level": "Medium"
    },
    "121": {
      "name": "Best Time to Buy and Sell Stock",
      "slug": "best-time-to-buy-and-sell-stock",
      "level": "Easy"
    },
    "122": {
      "name": "Best Time to Buy and Sell Stock II",
      "slug": "best-time-to-buy-and-sell-stock-ii",
      "level": "Medium"
    },
    "123": {
      "name": "Best Time to Buy and Sell Stock III",
      "slug": "best-time-to-buy-and-sell-stock-iii",
      "level": "Hard"
    },
    "124": {
      "name": "Binary Tree Maximum Path Sum",
      "slug": "binary-tree-maximum-path-sum",
      "level": "Hard"
    },
    "125": {
      "name": "Valid Palindrome",
      "slug": "valid-palindrome",
      "level": "Easy"
    },
    "127": {
      "name": "Word Ladder",
      "slug": "word-ladder",
      "level": "Hard"
    },
    "128": {
      "name": "Longest Consecutive Sequence",
      "slug": "longest-consecutive-sequence",
      "level": "Medium"
    },
    "129": {
      "name": "Sum Root to Leaf Numbers",
      "slug": "sum-root-to-leaf-numbers",
      "level": "Medium"
    },
    "130": {
      "name": "Surrounded Regions",
      "slug": "surrounded-regions",
      "level": "Medium"
    },
    "131": {
      "name": "Palindrome Partitioning",
      "slug": "palindrome-partitioning",
      "level": "Medium"
    },
    "132": {
      "name": "Palindrome Partitioning II",
      "slug": "palindrome-partitioning-ii",
      "level": "Hard"
    },
    "133": {
      "name": "Clone Graph",
      "slug": "clone-graph",
      "level": "Medium"
    },
    "134": {
      "name": "Gas Station",
      "slug": "gas-station",
      "level": "Medium"
    },
    "135": {
      "name": "Candy",
      "slug": "candy",
      "level": "Hard"
    },
    "136": {
      "name": "Single Number",
      "slug": "single-number",
      "level": "Easy"
    },
    "137": {
      "name": "Single Number II",
      "slug": "single-number-ii",
      "level": "Medium"
    },
    "138": {
      "name": "Copy List with Random Pointer",
      "slug": "copy-list-with-random-pointer",
      "level": "Medium"
    },
    "139": {
      "name": "Word Break",
      "slug": "word-break",
      "level": "Medium"
    },
    "140": {
      "name": "Word Break II",
      "slug": "word-break-ii",
      "level": "Hard"
    },
    "141": {
      "name": "Linked List Cycle",
      "slug": "linked-list-cycle",
      "level": "Easy"
    },
    "142": {
      "name": "Linked List Cycle II",
      "slug": "linked-list-cycle-ii",
      "level": "Medium"
    },
    "143": {
      "name": "Reorder List",
      "slug": "reorder-list",
      "level": "Medium"
    },
    "144": {
      "name": "Binary Tree Preorder Traversal",
      "slug": "binary-tree-preorder-traversal",
      "level": "Easy"
    },
    "145": {
      "name": "Binary Tree Postorder Traversal",
      "slug": "binary-tree-postorder-traversal",
      "level": "Easy"
    },
    "146": {
      "name": "LRU Cache",
      "slug": "lru-cache",
      "level": "Medium"
    },
    "147": {
      "name": "Insertion Sort List",
      "slug": "insertion-sort-list",
      "level": "Medium"
    },
    "148": {
      "name": "Sort List",
      "slug": "sort-list",
      "level": "Medium"
    },
    "149": {
      "name": "Max Points on a Line",
      "slug": "max-points-on-a-line",
      "level": "Hard"
    },
    "150": {
      "name": "Evaluate Reverse Polish Notation",
      "slug": "evaluate-reverse-polish-notation",
      "level": "Medium"
    },
    "151": {
      "name": "Reverse Words in a String",
      "slug": "reverse-words-in-a-string",
      "level": "Medium"
    },
    "152": {
      "name": "Maximum Product Subarray",
      "slug": "maximum-product-subarray",
      "level": "Medium"
    },
    "153": {
      "name": "Find Minimum in Rotated Sorted Array",
      "slug": "find-minimum-in-rotated-sorted-array",
      "level": "Medium"
    },
    "154": {
      "name": "Find Minimum in Rotated Sorted Array II",
      "slug": "find-minimum-in-rotated-sorted-array-ii",
      "level": "Hard"
    },
    "155": {
      "name": "Min Stack",
      "slug": "min-stack",
      "level": "Medium"
    },
    "160": {
      "name": "Intersection of Two Linked Lists",
      "slug": "intersection-of-two-linked-lists",
      "level": "Easy"
    },
    "162": {
      "name": "Find Peak Element",
      "slug": "find-peak-element",
      "level": "Medium"
    },
    "167": {
      "name": "Two Sum II - Input Array Is Sorted",
      "slug": "two-sum-ii-input-array-is-sorted",
      "level": "Medium"
    },
    "168": {
      "name": "Excel Sheet Column Title",
      "slug": "excel-sheet-column-title",
      "level": "Easy"
    },
    "169": {
      "name": "Majority Element",
      "slug": "majority-element",
      "level": "Easy"
    },
    "171": {
      "name": "Excel Sheet Column Number",
      "slug": "excel-sheet-column-number",
      "level": "Easy"
    },
    "172": {
      "name": "Factorial Trailing Zeroes",
      "slug": "factorial-trailing-zeroes",
      "level": "Medium"
    },
    "173": {
      "name": "Binary Search Tree Iterator",
      "slug": "binary-search-tree-iterator",
      "level": "Medium"
    },
    "174": {
      "name": "Dungeon Game",
      "slug": "dungeon-game",
      "level": "Hard"
    },
    "179": {
      "name": "Largest Number",
      "slug": "largest-number",
      "level": "Medium"
    },
    "187": {
      "name": "Repeated DNA Sequences",
      "slug": "repeated-dna-sequences",
      "level": "Medium"
    },
    "188": {
      "name": "Best Time to Buy and Sell Stock IV",
      "slug": "best-time-to-buy-and-sell-stock-iv",
      "level": "Hard"
    },
    "189": {
      "name": "Rotate Array",
      "slug": "rotate-array",
      "level": "Medium",
      "keywords": "reversal two pointers"
    },
    "190": {
      "name": "Reverse Bits",
      "slug": "reverse-bits",
      "level": "Easy"
    },
    "191": {
      "name": "Number of 1 Bits",
      "slug": "number-of-1-bits",
      "level": "Easy"
    },
    "198": {
      "name": "House Robber",
      "slug": "house-robber",
      "level": "Medium"
    },
    "199": {
      "name": "Binary Tree Right Side View",
      "slug": "binary-tree-right-side-view",
      "level": "Medium"
    },
    "200": {
      "name": "Number of Islands",
      "slug": "number-of-islands",
      "level": "Medium"
    },
    "201": {
      "name": "Bitwise AND of Numbers Range",
      "slug": "bitwise-and-of-numbers-range",
      "level": "Medium"
    },
    "202": {
      "name": "Happy Number",
      "slug": "happy-number",
      "level": "Easy"
    },
    "203": {
      "name": "Remove Linked List Elements",
      "slug": "remove-linked-list-elements",
      "level": "Easy"
    },
    "204": {
      "name": "Count Primes",
      "slug": "count-primes",
      "level": "Medium"
    },
    "205": {
      "name": "Isomorphic Strings",
      "slug": "isomorphic-strings",
      "level": "Easy"
    },
    "206": {
      "name": "Reverse Linked List",
      "slug": "reverse-linked-list",
      "level": "Easy"
    },
    "207": {
      "name": "Course Schedule",
      "slug": "course-schedule",
      "level": "Medium"
    },
    "208": {
      "name": "Implement Trie (Prefix Tree)",
      "slug": "implement-trie-prefix-tree",
      "level": "Medium"
    },
    "209": {
      "name": "Minimum Size Subarray Sum",
      "slug": "minimum-size-subarray-sum",
      "level": "Medium"
    },
    "210": {
      "name": "Course Schedule II",
      "slug": "course-schedule-ii",
      "level": "Medium"
    },
    "211": {
      "name": "Design Add and Search Words Data Structure",
      "slug": "design-add-and-search-words-data-structure",
      "level": "Medium"
    },
    "212": {
      "name": "Word Search II",
      "slug": "word-search-ii",
      "level": "Hard"
    },
    "213": {
      "name": "House Robber II",
      "slug": "house-robber-ii",
      "level": "Medium"
    },
    "214": {
      "name": "Shortest Palindrome",
      "slug": "shortest-palindrome",
      "level": "Hard"
    },
    "215": {
      "name": "Kth Largest Element in an Array",
      "slug": "kth-largest-element-in-an-array",
      "level": "Medium"
    },
    "216": {
      "name": "Combination Sum III",
      "slug": "combination-sum-iii",
      "level": "Medium"
    },
    "217": {
      "name": "Contains Duplicate",
      "slug": "contains-duplicate",
      "level": "Easy"
    },
    "218": {
      "name": "The Skyline Problem",
      "slug": "the-skyline-problem",
      "level": "Hard"
    },
    "219": {
      "name": "Contains Duplicate II",
      "slug": "contains-duplicate-ii",
      "level": "Easy"
    },
    "220": {
      "name": "Contains Duplicate III",
      "slug": "contains-duplicate-iii",
      "level": "Hard"
    },
    "221": {
      "name": "Maximal Square",
      "slug": "maximal-square",
      "level": "Medium"
    },
    "222": {
      "name": "Count Complete Tree Nodes",
      "slug": "count-complete-tree-nodes",
      "level": "Medium"
    },
    "223": {
      "name": "Rectangle Area",
      "slug": "rectangle-area",
      "level": "Medium"
    },
    "224": {
      "name": "Basic Calculator",
      "slug": "basic-calculator",
      "level": "Hard"
    },
    "225": {
      "name": "Implement Stack using Queues",
      "slug": "implement-stack-using-queues",
      "level": "Easy"
    },
    "226": {
      "name": "Invert Binary Tree",
      "slug": "invert-binary-tree",
      "level": "Easy"
    },
    "227": {
      "name": "Basic Calculator II",
      "slug": "basic-calculator-ii",
      "level": "Medium"
    },
    "229": {
      "name": "Majority Element II",
      "slug": "majority-element-ii",
      "level": "Medium"
    },
    "230": {
      "name": "Kth Smallest Element in a BST",
      "slug": "kth-smallest-element-in-a-bst",
      "level": "Medium"
    },
    "231": {
      "name": "Power of Two",
      "slug": "power-of-two",
      "level": "Easy"
    },
    "232": {
      "name": "Implement Queue using Stacks",
      "slug": "implement-queue-using-stacks",
      "level": "Easy"
    },
    "233": {
      "name": "Number of Digit One",
      "slug": "number-of-digit-one",
      "level": "Hard"
    },
    "234": {
      "name": "Palindrome Linked List",
      "slug": "palindrome-linked-list",
      "level": "Easy"
    },
    "235": {
      "name": "Lowest Common Ancestor of a Binary Search Tree",
      "slug": "lowest-common-ancestor-of-a-binary-search-tree",
      "level": "Medium"
    },
    "236": {
      "name": "Lowest Common Ancestor of a Binary Tree",
      "slug": "lowest-common-ancestor-of-a-binary-tree",
      "level": "Medium"
    },
    "237": {
      "name": "Delete Node in a Linked List",
      "slug": "delete-node-in-a-linked-list",
      "level": "Medium"
    },
    "238": {
      "name": "Product of Array Except Self",
      "slug": "product-of-array-except-self",
      "level": "Medium"
    },
    "239": {
      "name": "Sliding Window Maximum",
      "slug": "sliding-window-maximum",
      "level": "Hard"
    },
    "240": {
      "name": "Search a 2D Matrix II",
      "slug": "search-a-2d-matrix-ii",
      "level": "Medium"
    },
    "241": {
      "name": "Different Ways to Add Parentheses",
      "slug": "different-ways-to-add-parentheses",
      "level": "Medium"
    },
    "242": {
      "name": "Valid Anagram",
      "slug": "valid-anagram",
      "level": "Easy"
    },
    "252": {
      "name": "Meeting Rooms",
      "slug": "meeting-rooms",
      "level": "Easy",
      "premium": true
    },
    "253": {
      "name": "Meeting Rooms II",
      "slug": "meeting-rooms-ii",
      "level": "Medium",
      "premium": true
    },
    "257": {
      "name": "Binary Tree Paths",
      "slug": "binary-tree-paths",
      "level": "Easy"
    },
    "258": {
      "name": "Add Digits",
      "slug": "add-digits",
      "level": "Easy"
    },
    "260": {
      "name": "Single Number III",
      "slug": "single-number-iii",
      "level": "Medium"
    },
    "263": {
      "name": "Ugly Number",
      "slug": "ugly-number",
      "level": "Easy"
    },
    "264": {
      "name": "Ugly Number II",
      "slug": "ugly-number-ii",
      "level": "Medium"
    },
    "268": {
      "name": "Missing Number",
      "slug": "missing-number",
      "level": "Easy"
    },
    "273": {
      "name": "Integer to English Words",
      "slug": "integer-to-english-words",
      "level": "Hard"
    },
    "279": {
      "name": "Perfect Squares",
      "slug": "perfect-squares",
      "level": "Medium"
    },
    "282": {
      "name": "Expression Add Operators",
      "slug": "expression-add-operators",
      "level": "Hard"
    },
    "283": {
      "name": "Move Zeroes",
      "slug": "move-zeroes",
      "level": "Easy"
    },
    "287": {
      "name": "Find the Duplicate Number",
      "slug": "find-the-duplicate-number",
      "level": "Medium"
    },
    "289": {
      "name": "Game of Life",
      "slug": "game-of-life",
      "level": "Medium"
    },
    "290": {
      "name": "Word Pattern",
      "slug": "word-pattern",
      "level": "Easy"
    },
    "292": {
      "name": "Nim Game",
      "slug": "nim-game",
      "level": "Easy"
    },
    "295": {
      "name": "Find Median from Data Stream",
      "slug": "find-median-from-data-stream",
      "level": "Hard"
    },
    "297": {
      "name": "Serialize and Deserialize Binary Tree",
      "slug": "serialize-and-deserialize-binary-tree",
      "level": "Hard"
    },
    "300": {
      "name": "Longest Increasing Subsequence",
      "slug": "longest-increasing-subsequence",
      "level": "Medium"
    },
    "303": {
      "name": "Range Sum Query - Immutable",
      "slug": "range-sum-query-immutable",
      "level": "Easy"
    },
    "304": {
      "name": "Range Sum Query 2D - Immutable",
      "slug": "range-sum-query-2d-immutable",
      "level": "Medium"
    },
    "307": {
      "name": "Range Sum Query - Mutable",
      "slug": "range-sum-query-mutable",
      "level": "Medium"
    },
    "309": {
      "name": "Best Time to Buy and Sell Stock with Cooldown",
      "slug": "best-time-to-buy-and-sell-stock-with-cooldown",
      "level": "Medium"
    },
    "310": {
      "name": "Minimum Height Trees",
      "slug": "minimum-height-trees",
      "level": "Medium"
    },
    "312": {
      "name": "Burst Balloons",
      "slug": "burst-balloons",
      "level": "Hard"
    },
    "315": {
      "name": "Count of Smaller Numbers After Self",
      "slug": "count-of-smaller-numbers-after-self",
      "level": "Hard"
    },
    "316": {
      "name": "Remove Duplicate Letters",
      "slug": "remove-duplicate-letters",
      "level": "Medium"
    },
    "318": {
      "name": "Maximum Product of Word Lengths",
      "slug": "maximum-product-of-word-lengths",
      "level": "Medium"
    },
    "322": {
      "name": "Coin Change",
      "slug": "coin-change",
      "level": "Medium"
    },
    "325": {
      "name": "Maximum Size Subarray Sum Equals k",
      "slug": "maximum-size-subarray-sum-equals-k",
      "level": "Medium",
      "premium": true,
      "keywords": "prefix sum hashing hashmap"
    },
    "326": {
      "name": "Power of Three",
      "slug": "power-of-three",
      "level": "Easy"
    },
    "327": {
      "name": "Count of Range Sum",
      "slug": "count-of-range-sum",
      "level": "Hard"
    },
    "328": {
      "name": "Odd Even Linked List",
      "slug": "odd-even-linked-list",
      "level": "Medium"
    },
    "329": {
      "name": "Longest Increasing Path in a Matrix",
      "slug": "longest-increasing-path-in-a-matrix",
      "level": "Hard"
    },
    "332": {
      "name": "Reconstruct Itinerary",
      "slug": "reconstruct-itinerary",
      "level": "Hard"
    },
    "337": {
      "name": "House Robber III",
      "slug": "house-robber-iii",
      "level": "Medium"
    },
    "338": {
      "name": "Counting Bits",
      "slug": "counting-bits",
      "level": "Easy"
    },
    "340": {
      "name": "Longest Substring with At Most K Distinct Characters",
      "slug": "longest-substring-with-at-most-k-distinct-characters",
      "level": "Medium",
      "premium": true
    },
    "341": {
      "name": "Flatten Nested List Iterator",
      "slug": "flatten-nested-list-iterator",
      "level": "Medium"
    },
    "342": {
      "name": "Power of Four",
      "slug": "power-of-four",
      "level": "Easy"
    },
    "343": {
      "name": "Integer Break",
      "slug": "integer-break",
      "level": "Medium"
    },
    "344": {
      "name": "Reverse String",
      "slug": "reverse-string",
      "level": "Easy"
    },
    "345": {
      "name": "Reverse Vowels of a String",
      "slug": "reverse-vowels-of-a-string",
      "level": "Easy"
    },
    "346": {
      "name": "Moving Average from Data Stream",
      "slug": "moving-average-from-data-stream",
      "level": "Easy",
      "premium": true
    },
    "347": {
      "name": "Top K Frequent Elements",
      "slug": "top-k-frequent-elements",
      "level": "Medium"
    },
    "349": {
      "name": "Intersection of Two Arrays",
      "slug": "intersection-of-two-arrays",
      "level": "Easy"
    },
    "350": {
      "name": "Intersection of Two Arrays II",
      "slug": "intersection-of-two-arrays-ii",
      "level": "Easy"
    },
    "352": {
      "name": "Data Stream as Disjoint Intervals",
      "slug": "data-stream-as-disjoint-intervals",
      "level": "Hard"
    },
    "354": {
      "name": "Russian Doll Envelopes",
      "slug": "russian-doll-envelopes",
      "level": "Hard"
    },
    "355": {
      "name": "Design Twitter",
      "slug": "design-twitter",
      "level": "Medium"
    },
    "357": {
      "name": "Count Numbers with Unique Digits",
      "slug": "count-numbers-with-unique-digits",
      "level": "Medium"
    },
    "362": {
      "name": "Design Hit Counter",
      "slug": "design-hit-counter",
      "level": "Medium",
      "premium": true
    },
    "367": {
      "name": "Valid Perfect Square",
      "slug": "valid-perfect-square",
      "level": "Easy"
    },
    "368": {
      "name": "Largest Divisible Subset",
      "slug": "largest-divisible-subset",
      "level": "Medium"
    },
    "369": {
      "name": "Plus One Linked List",
      "slug": "plus-one-linked-list",
      "level": "Medium",
      "premium": true
    },
    "370": {
      "name": "Range Addition",
      "slug": "range-addition",
      "level": "Medium",
      "premium": true
    },
    "371": {
      "name": "Sum of Two Integers",
      "slug": "sum-of-two-integers",
      "level": "Medium"
    },
    "375": {
      "name": "Guess Number Higher or Lower II",
      "slug": "guess-number-higher-or-lower-ii",
      "level": "Medium"
    },
    "376": {
      "name": "Wiggle Subsequence",
      "slug": "wiggle-subsequence",
      "level": "Medium"
    },
    "377": {
      "name": "Combination Sum IV",
      "slug": "combination-sum-iv",
      "level": "Medium"
    },
    "378": {
      "name": "Kth Smallest Element in a Sorted Matrix",
      "slug": "kth-smallest-element-in-a-sorted-matrix",
      "level": "Medium"
    },
    "380": {
      "name": "Insert Delete GetRandom O(1)",
      "slug": "insert-delete-getrandom-o1",
      "level": "Medium"
    },
    "381": {
      "name": "Insert Delete GetRandom O(1) - Duplicates allowed",
      "slug": "insert-delete-getrandom-o1-duplicates-allowed",
      "level": "Hard"
    },
    "382": {
      "name": "Linked List Random Node",
      "slug": "linked-list-random-node",
      "level": "Medium"
    },
    "383": {
      "name": "Ransom Note",
      "slug": "ransom-note",
      "level": "Easy"
    },
    "384": {
      "name": "Shuffle an Array",
      "slug": "shuffle-an-array",
      "level": "Medium"
    },
    "387": {
      "name": "First Unique Character in a String",
      "slug": "first-unique-character-in-a-string",
      "level": "Easy"
    },
    "389": {
      "name": "Find the Difference",
      "slug": "find-the-difference",
      "level": "Easy"
    },
    "392": {
      "name": "Is Subsequence",
      "slug": "is-subsequence",
      "level": "Easy"
    },
    "394": {
      "name": "Decode String",
      "slug": "decode-string",
      "level": "Medium"
    },
    "395": {
      "name": "Longest Substring with At Least K Repeating Characters",
      "slug": "longest-substring-with-at-least-k-repeating-characters",
      "level": "Medium"
    },
    "398": {
      "name": "Random Pick Index",
      "slug": "random-pick-index",
      "level": "Medium"
    },
    "399": {
      "name": "Evaluate Division",
      "slug": "evaluate-division",
      "level": "Medium"
    },
    "401": {
      "name": "Binary Watch",
      "slug": "binary-watch",
      "level": "Easy"
    },
    "402": {
      "name": "Remove K Digits",
      "slug": "remove-k-digits",
      "level": "Medium"
    },
    "404": {
      "name": "Sum of Left Leaves",
      "slug": "sum-of-left-leaves",
      "level": "Easy"
    },
    "405": {
      "name": "Convert a Number to Hexadecimal",
      "slug": "convert-a-number-to-hexadecimal",
      "level": "Easy"
    },
    "409": {
      "name": "Longest Palindrome",
      "slug": "longest-palindrome",
      "level": "Easy"
    },
    "410": {
      "name": "Split Array Largest Sum",
      "slug": "split-array-largest-sum",
      "level": "Hard"
    },
    "413": {
      "name": "Arithmetic Slices",
      "slug": "arithmetic-slices",
      "level": "Medium"
    },
    "414": {
      "name": "Third Maximum Number",
      "slug": "third-maximum-number",
      "level": "Easy"
    },
    "415": {
      "name": "Add Strings",
      "slug": "add-strings",
      "level": "Easy"
    },
    "416": {
      "name": "Partition Equal Subset Sum",
      "slug": "partition-equal-subset-sum",
      "level": "Medium"
    },
    "417": {
      "name": "Pacific Atlantic Water Flow",
      "slug": "pacific-atlantic-water-flow",
      "level": "Medium"
    },
    "421": {
      "name": "Maximum XOR of Two Numbers in an Array",
      "slug": "maximum-xor-of-two-numbers-in-an-array",
      "level": "Medium"
    },
    "424": {
      "name": "Longest Repeating Character Replacement",
      "slug": "longest-repeating-character-replacement",
      "level": "Medium"
    },
    "429": {
      "name": "N-ary Tree Level Order Traversal",
      "slug": "n-ary-tree-level-order-traversal",
      "level": "Medium"
    },
    "430": {
      "name": "Flatten a Multilevel Doubly Linked List",
      "slug": "flatten-a-multilevel-doubly-linked-list",
      "level": "Medium"
    },
    "433": {
      "name": "Minimum Genetic Mutation",
      "slug": "minimum-genetic-mutation",
      "level": "Medium"
    },
    "435": {
      "name": "Non-overlapping Intervals",
      "slug": "non-overlapping-intervals",
      "level": "Medium"
    },
    "437": {
      "name": "Path Sum III",
      "slug": "path-sum-iii",
      "level": "Medium"
    },
    "438": {
      "name": "Find All Anagrams in a String",
      "slug": "find-all-anagrams-in-a-string",
      "level": "Medium",
      "keywords": "sliding window hashing frequency"
    },
    "441": {
      "name": "Arranging Coins",
      "slug": "arranging-coins",
      "level": "Easy"
    },
    "442": {
      "name": "Find All Duplicates in an Array",
      "slug": "find-all-duplicates-in-an-array",
      "level": "Medium"
    },
    "443": {
      "name": "String Compression",
      "slug": "string-compression",
      "level": "Medium"
    },
    "445": {
      "name": "Add Two Numbers II",
      "slug": "add-two-numbers-ii",
      "level": "Medium"
    },
    "448": {
      "name": "Find All Numbers Disappeared in an Array",
      "slug": "find-all-numbers-disappeared-in-an-array",
      "level": "Easy"
    },
    "449": {
      "name": "Serialize and Deserialize BST",
      "slug": "serialize-and-deserialize-bst",
      "level": "Medium"
    },
    "450": {
      "name": "Delete Node in a BST",
      "slug": "delete-node-in-a-bst",
      "level": "Medium"
    },
    "451": {
      "name": "Sort Characters By Frequency",
      "slug": "sort-characters-by-frequency",
      "level": "Medium"
    },
    "452": {
      "name": "Minimum Number of Arrows to Burst Balloons",
      "slug": "minimum-number-of-arrows-to-burst-balloons",
      "level": "Medium"
    },
    "453": {
      "name": "Minimum Moves to Equal Array Elements",
      "slug": "minimum-moves-to-equal-array-elements",
      "level": "Medium"
    },
    "454": {
      "name": "4Sum II",
      "slug": "4sum-ii",
      "level": "Medium"
    },
    "455": {
      "name": "Assign Cookies",
      "slug": "assign-cookies",
      "level": "Easy"
    },
    "456": {
      "name": "132 Pattern",
      "slug": "132-pattern",
      "level": "Medium"
    },
    "459": {
      "name": "Repeated Substring Pattern",
      "slug": "repeated-substring-pattern",
      "level": "Easy"
    },
    "460": {
      "name": "LFU Cache",
      "slug": "lfu-cache",
      "level": "Hard"
    },
    "461": {
      "name": "Hamming Distance",
      "slug": "hamming-distance",
      "level": "Easy"
    },
    "462": {
      "name": "Minimum Moves to Equal Array Elements II",
      "slug": "minimum-moves-to-equal-array-elements-ii",
      "level": "Medium"
    },
    "463": {
      "name": "Island Perimeter",
      "slug": "island-perimeter",
      "level": "Easy"
    },
    "464": {
      "name": "Can I Win",
      "slug": "can-i-win",
      "level": "Medium"
    },
    "473": {
      "name": "Matchsticks to Square",
      "slug": "matchsticks-to-square",
      "level": "Medium"
    },
    "474": {
      "name": "Ones and Zeroes",
      "slug": "ones-and-zeroes",
      "level": "Medium"
    },
    "476": {
      "name": "Number Complement",
      "slug": "number-complement",
      "level": "Easy"
    },
    "480": {
      "name": "Sliding Window Median",
      "slug": "sliding-window-median",
      "level": "Hard"
    },
    "482": {
      "name": "License Key Formatting",
      "slug": "license-key-formatting",
      "level": "Easy"
    },
    "485": {
      "name": "Max Consecutive Ones",
      "slug": "max-consecutive-ones",
      "level": "Easy"
    },
    "486": {
      "name": "Predict the Winner",
      "slug": "predict-the-winner",
      "level": "Medium"
    },
    "493": {
      "name": "Reverse Pairs",
      "slug": "reverse-pairs",
      "level": "Hard"
    },
    "494": {
      "name": "Target Sum",
      "slug": "target-sum",
      "level": "Medium"
    },
    "496": {
      "name": "Next Greater Element I",
      "slug": "next-greater-element-i",
      "level": "Easy"
    },
    "498": {
      "name": "Diagonal Traverse",
      "slug": "diagonal-traverse",
      "level": "Medium"
    },
    "501": {
      "name": "Find Mode in Binary Search Tree",
      "slug": "find-mode-in-binary-search-tree",
      "level": "Easy"
    },
    "502": {
      "name": "IPO",
      "slug": "ipo",
      "level": "Hard"
    },
    "503": {
      "name": "Next Greater Element II",
      "slug": "next-greater-element-ii",
      "level": "Medium"
    },
    "506": {
      "name": "Relative Ranks",
      "slug": "relative-ranks",
      "level": "Easy"
    },
    "507": {
      "name": "Perfect Number",
      "slug": "perfect-number",
      "level": "Easy"
    },
    "509": {
      "name": "Fibonacci Number",
      "slug": "fibonacci-number",
      "level": "Easy"
    },
    "513": {
      "name": "Find Bottom Left Tree Value",
      "slug": "find-bottom-left-tree-value",
      "level": "Medium"
    },
    "515": {
      "name": "Find Largest Value in Each Tree Row",
      "slug": "find-largest-value-in-each-tree-row",
      "level": "Medium"
    },
    "516": {
      "name": "Longest Palindromic Subsequence",
      "slug": "longest-palindromic-subsequence",
      "level": "Medium"
    },
    "518": {
      "name": "Coin Change II",
      "slug": "coin-change-ii",
      "level": "Medium"
    },
    "523": {
      "name": "Continuous Subarray Sum",
      "slug": "continuous-subarray-sum",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap"
    },
    "525": {
      "name": "Contiguous Array",
      "slug": "contiguous-array",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap"
    },
    "526": {
      "name": "Beautiful Arrangement",
      "slug": "beautiful-arrangement",
      "level": "Medium"
    },
    "528": {
      "name": "Random Pick with Weight",
      "slug": "random-pick-with-weight",
      "level": "Medium"
    },
    "530": {
      "name": "Minimum Absolute Difference in BST",
      "slug": "minimum-absolute-difference-in-bst",
      "level": "Easy"
    },
    "538": {
      "name": "Convert BST to Greater Tree",
      "slug": "convert-bst-to-greater-tree",
      "level": "Medium"
    },
    "540": {
      "name": "Single Element in a Sorted Array",
      "slug": "single-element-in-a-sorted-array",
      "level": "Medium"
    },
    "541": {
      "name": "Reverse String II",
      "slug": "reverse-string-ii",
      "level": "Easy"
    },
    "542": {
      "name": "01 Matrix",
      "slug": "01-matrix",
      "level": "Medium"
    },
    "543": {
      "name": "Diameter of Binary Tree",
      "slug": "diameter-of-binary-tree",
      "level": "Easy"
    },
    "546": {
      "name": "Remove Boxes",
      "slug": "remove-boxes",
      "level": "Hard"
    },
    "547": {
      "name": "Number of Provinces",
      "slug": "number-of-provinces",
      "level": "Medium"
    },
    "557": {
      "name": "Reverse Words in a String III",
      "slug": "reverse-words-in-a-string-iii",
      "level": "Easy"
    },
    "559": {
      "name": "Maximum Depth of N-ary Tree",
      "slug": "maximum-depth-of-n-ary-tree",
      "level": "Easy"
    },
    "560": {
      "name": "Subarray Sum Equals K",
      "slug": "subarray-sum-equals-k",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap"
    },
    "561": {
      "name": "Array Partition",
      "slug": "array-partition",
      "level": "Easy"
    },
    "563": {
      "name": "Binary Tree Tilt",
      "slug": "binary-tree-tilt",
      "level": "Easy"
    },
    "566": {
      "name": "Reshape the Matrix",
      "slug": "reshape-the-matrix",
      "level": "Easy"
    },
    "567": {
      "name": "Permutation in String",
      "slug": "permutation-in-string",
      "level": "Medium",
      "keywords": "sliding window hashing frequency"
    },
    "572": {
      "name": "Subtree of Another Tree",
      "slug": "subtree-of-another-tree",
      "level": "Easy"
    },
    "576": {
      "name": "Out of Boundary Paths",
      "slug": "out-of-boundary-paths",
      "level": "Medium"
    },
    "583": {
      "name": "Delete Operation for Two Strings",
      "slug": "delete-operation-for-two-strings",
      "level": "Medium"
    },
    "589": {
      "name": "N-ary Tree Preorder Traversal",
      "slug": "n-ary-tree-preorder-traversal",
      "level": "Easy"
    },
    "590": {
      "name": "N-ary Tree Postorder Traversal",
      "slug": "n-ary-tree-postorder-traversal",
      "level": "Easy"
    },
    "600": {
      "name": "Non-negative Integers without Consecutive Ones",
      "slug": "non-negative-integers-without-consecutive-ones",
      "level": "Hard"
    },
    "617": {
      "name": "Merge Two Binary Trees",
      "slug": "merge-two-binary-trees",
      "level": "Easy"
    },
    "621": {
      "name": "Task Scheduler",
      "slug": "task-scheduler",
      "level": "Medium"
    },
    "622": {
      "name": "Design Circular Queue",
      "slug": "design-circular-queue",
      "level": "Medium"
    },
    "628": {
      "name": "Maximum Product of Three Numbers",
      "slug": "maximum-product-of-three-numbers",
      "level": "Easy"
    },
    "629": {
      "name": "K Inverse Pairs Array",
      "slug": "k-inverse-pairs-array",
      "level": "Hard"
    },
    "637": {
      "name": "Average of Levels in Binary Tree",
      "slug": "average-of-levels-in-binary-tree",
      "level": "Easy"
    },
    "641": {
      "name": "Design Circular Deque",
      "slug": "design-circular-deque",
      "level": "Medium"
    },
    "643": {
      "name": "Maximum Average Subarray I",
      "slug": "maximum-average-subarray-i",
      "level": "Easy"
    },
    "645": {
      "name": "Set Mismatch",
      "slug": "set-mismatch",
      "level": "Easy"
    },
    "646": {
      "name": "Maximum Length of Pair Chain",
      "slug": "maximum-length-of-pair-chain",
      "level": "Medium"
    },
    "647": {
      "name": "Palindromic Substrings",
      "slug": "palindromic-substrings",
      "level": "Medium"
    },
    "648": {
      "name": "Replace Words",
      "slug": "replace-words",
      "level": "Medium"
    },
    "649": {
      "name": "Dota2 Senate",
      "slug": "dota2-senate",
      "level": "Medium"
    },
    "652": {
      "name": "Find Duplicate Subtrees",
      "slug": "find-duplicate-subtrees",
      "level": "Medium"
    },
    "653": {
      "name": "Two Sum IV - Input is a BST",
      "slug": "two-sum-iv-input-is-a-bst",
      "level": "Easy"
    },
    "654": {
      "name": "Maximum Binary Tree",
      "slug": "maximum-binary-tree",
      "level": "Medium"
    },
    "662": {
      "name": "Maximum Width of Binary Tree",
      "slug": "maximum-width-of-binary-tree",
      "level": "Medium"
    },
    "664": {
      "name": "Strange Printer",
      "slug": "strange-printer",
      "level": "Hard"
    },
    "669": {
      "name": "Trim a Binary Search Tree",
      "slug": "trim-a-binary-search-tree",
      "level": "Medium"
    },
    "673": {
      "name": "Number of Longest Increasing Subsequence",
      "slug": "number-of-longest-increasing-subsequence",
      "level": "Medium"
    },
    "678": {
      "name": "Valid Parenthesis String",
      "slug": "valid-parenthesis-string",
      "level": "Medium"
    },
    "680": {
      "name": "Valid Palindrome II",
      "slug": "valid-palindrome-ii",
      "level": "Easy"
    },
    "682": {
      "name": "Baseball Game",
      "slug": "baseball-game",
      "level": "Easy"
    },
    "684": {
      "name": "Redundant Connection",
      "slug": "redundant-connection",
      "level": "Medium"
    },
    "686": {
      "name": "Repeated String Match",
      "slug": "repeated-string-match",
      "level": "Medium"
    },
    "688": {
      "name": "Knight Probability in Chessboard",
      "slug": "knight-probability-in-chessboard",
      "level": "Medium"
    },
    "692": {
      "name": "Top K Frequent Words",
      "slug": "top-k-frequent-words",
      "level": "Medium"
    },
    "693": {
      "name": "Binary Number with Alternating Bits",
      "slug": "binary-number-with-alternating-bits",
      "level": "Easy"
    },
    "695": {
      "name": "Max Area of Island",
      "slug": "max-area-of-island",
      "level": "Medium"
    },
    "697": {
      "name": "Degree of an Array",
      "slug": "degree-of-an-array",
      "level": "Easy",
      "keywords": "hashing frequency"
    },
    "698": {
      "name": "Partition to K Equal Sum Subsets",
      "slug": "partition-to-k-equal-sum-subsets",
      "level": "Medium"
    },
    "699": {
      "name": "Falling Squares",
      "slug": "falling-squares",
      "level": "Hard"
    },
    "700": {
      "name": "Search in a Binary Search Tree",
      "slug": "search-in-a-binary-search-tree",
      "level": "Easy"
    },
    "701": {
      "name": "Insert into a Binary Search Tree",
      "slug": "insert-into-a-binary-search-tree",
      "level": "Medium"
    },
    "703": {
      "name": "Kth Largest Element in a Stream",
      "slug": "kth-largest-element-in-a-stream",
      "level": "Easy"
    },
    "704": {
      "name": "Binary Search",
      "slug": "binary-search",
      "level": "Easy"
    },
    "705": {
      "name": "Design HashSet",
      "slug": "design-hashset",
      "level": "Easy"
    },
    "706": {
      "name": "Design HashMap",
      "slug": "design-hashmap",
      "level": "Easy"
    },
    "707": {
      "name": "Design Linked List",
      "slug": "design-linked-list",
      "level": "Medium"
    },
    "708": {
      "name": "Insert into a Sorted Circular Linked List",
      "slug": "insert-into-a-sorted-circular-linked-list",
      "level": "Medium",
      "premium": true
    },
    "709": {
      "name": "To Lower Case",
      "slug": "to-lower-case",
      "level": "Easy"
    },
    "712": {
      "name": "Minimum ASCII Delete Sum for Two Strings",
      "slug": "minimum-ascii-delete-sum-for-two-strings",
      "level": "Medium"
    },
    "713": {
      "name": "Subarray Product Less Than K",
      "slug": "subarray-product-less-than-k",
      "level": "Medium"
    },
    "714": {
      "name": "Best Time to Buy and Sell Stock with Transaction Fee",
      "slug": "best-time-to-buy-and-sell-stock-with-transaction-fee",
      "level": "Medium"
    },
    "721": {
      "name": "Accounts Merge",
      "slug": "accounts-merge",
      "level": "Medium"
    },
    "724": {
      "name": "Find Pivot Index",
      "slug": "find-pivot-index",
      "level": "Easy"
    },
    "725": {
      "name": "Split Linked List in Parts",
      "slug": "split-linked-list-in-parts",
      "level": "Medium"
    },
    "729": {
      "name": "My Calendar I",
      "slug": "my-calendar-i",
      "level": "Medium"
    },
    "731": {
      "name": "My Calendar II",
      "slug": "my-calendar-ii",
      "level": "Medium"
    },
    "732": {
      "name": "My Calendar III",
      "slug": "my-calendar-iii",
      "level": "Hard"
    },
    "733": {
      "name": "Flood Fill",
      "slug": "flood-fill",
      "level": "Easy"
    },
    "735": {
      "name": "Asteroid Collision",
      "slug": "asteroid-collision",
      "level": "Medium"
    },
    "739": {
      "name": "Daily Temperatures",
      "slug": "daily-temperatures",
      "level": "Medium"
    },
    "740": {
      "name": "Delete and Earn",
      "slug": "delete-and-earn",
      "level": "Medium"
    },
    "743": {
      "name": "Network Delay Time",
      "slug": "network-delay-time",
      "level": "Medium"
    },
    "744": {
      "name": "Find Smallest Letter Greater Than Target",
      "slug": "find-smallest-letter-greater-than-target",
      "level": "Easy"
    },
    "746": {
      "name": "Min Cost Climbing Stairs",
      "slug": "min-cost-climbing-stairs",
      "level": "Easy"
    },
    "747": {
      "name": "Largest Number At Least Twice of Others",
      "slug": "largest-number-at-least-twice-of-others",
      "level": "Easy"
    },
    "752": {
      "name": "Open the Lock",
      "slug": "open-the-lock",
      "level": "Medium"
    },
    "763": {
      "name": "Partition Labels",
      "slug": "partition-labels",
      "level": "Medium"
    },
    "767": {
      "name": "Reorganize String",
      "slug": "reorganize-string",
      "level": "Medium"
    },
    "771": {
      "name": "Jewels and Stones",
      "slug": "jewels-and-stones",
      "level": "Easy"
    },
    "778": {
      "name": "Swim in Rising Water",
      "slug": "swim-in-rising-water",
      "level": "Hard"
    },
    "779": {
      "name": "K-th Symbol in Grammar",
      "slug": "k-th-symbol-in-grammar",
      "level": "Medium"
    },
    "783": {
      "name": "Minimum Distance Between BST Nodes",
      "slug": "minimum-distance-between-bst-nodes",
      "level": "Easy"
    },
    "784": {
      "name": "Letter Case Permutation",
      "slug": "letter-case-permutation",
      "level": "Medium"
    },
    "785": {
      "name": "Is Graph Bipartite?",
      "slug": "is-graph-bipartite",
      "level": "Medium"
    },
    "787": {
      "name": "Cheapest Flights Within K Stops",
      "slug": "cheapest-flights-within-k-stops",
      "level": "Medium"
    },
    "790": {
      "name": "Domino and Tromino Tiling",
      "slug": "domino-and-tromino-tiling",
      "level": "Medium"
    },
    "796": {
      "name": "Rotate String",
      "slug": "rotate-string",
      "level": "Easy"
    },
    "797": {
      "name": "All Paths From Source to Target",
      "slug": "all-paths-from-source-to-target",
      "level": "Medium"
    },
    "802": {
      "name": "Find Eventual Safe States",
      "slug": "find-eventual-safe-states",
      "level": "Medium"
    },
    "808": {
      "name": "Soup Servings",
      "slug": "soup-servings",
      "level": "Medium"
    },
    "819": {
      "name": "Most Common Word",
      "slug": "most-common-word",
      "level": "Easy"
    },
    "836": {
      "name": "Rectangle Overlap",
      "slug": "rectangle-overlap",
      "level": "Easy"
    },
    "837": {
      "name": "New 21 Game",
      "slug": "new-21-game",
      "level": "Medium"
    },
    "841": {
      "name": "Keys and Rooms",
      "slug": "keys-and-rooms",
      "level": "Medium"
    },
    "844": {
      "name": "Backspace String Compare",
      "slug": "backspace-string-compare",
      "level": "Easy"
    },
    "847": {
      "name": "Shortest Path Visiting All Nodes",
      "slug": "shortest-path-visiting-all-nodes",
      "level": "Hard"
    },
    "848": {
      "name": "Shifting Letters",
      "slug": "shifting-letters",
      "level": "Medium"
    },
    "850": {
      "name": "Rectangle Area II",
      "slug": "rectangle-area-ii",
      "level": "Hard"
    },
    "852": {
      "name": "Peak Index in a Mountain Array",
      "slug": "peak-index-in-a-mountain-array",
      "level": "Medium"
    },
    "855": {
      "name": "Exam Room",
      "slug": "exam-room",
      "level": "Medium"
    },
    "856": {
      "name": "Score of Parentheses",
      "slug": "score-of-parentheses",
      "level": "Medium"
    },
    "862": {
      "name": "Shortest Subarray with Sum at Least K",
      "slug": "shortest-subarray-with-sum-at-least-k",
      "level": "Hard"
    },
    "863": {
      "name": "All Nodes Distance K in Binary Tree",
      "slug": "all-nodes-distance-k-in-binary-tree",
      "level": "Medium"
    },
    "865": {
      "name": "Smallest Subtree with all the Deepest Nodes",
      "slug": "smallest-subtree-with-all-the-deepest-nodes",
      "level": "Medium"
    },
    "867": {
      "name": "Transpose Matrix",
      "slug": "transpose-matrix",
      "level": "Easy"
    },
    "868": {
      "name": "Binary Gap",
      "slug": "binary-gap",
      "level": "Easy"
    },
    "872": {
      "name": "Leaf-Similar Trees",
      "slug": "leaf-similar-trees",
      "level": "Easy"
    },
    "875": {
      "name": "Koko Eating Bananas",
      "slug": "koko-eating-bananas",
      "level": "Medium"
    },
    "876": {
      "name": "Middle of the Linked List",
      "slug": "middle-of-the-linked-list",
      "level": "Easy"
    },
    "877": {
      "name": "Stone Game",
      "slug": "stone-game",
      "level": "Medium"
    },
    "884": {
      "name": "Uncommon Words from Two Sentences",
      "slug": "uncommon-words-from-two-sentences",
      "level": "Easy"
    },
    "886": {
      "name": "Possible Bipartition",
      "slug": "possible-bipartition",
      "level": "Medium"
    },
    "887": {
      "name": "Super Egg Drop",
      "slug": "super-egg-drop",
      "level": "Hard"
    },
    "889": {
      "name": "Construct Binary Tree from Preorder and Postorder Traversal",
      "slug": "construct-binary-tree-from-preorder-and-postorder-traversal",
      "level": "Medium"
    },
    "895": {
      "name": "Maximum Frequency Stack",
      "slug": "maximum-frequency-stack",
      "level": "Hard"
    },
    "896": {
      "name": "Monotonic Array",
      "slug": "monotonic-array",
      "level": "Easy"
    },
    "901": {
      "name": "Online Stock Span",
      "slug": "online-stock-span",
      "level": "Medium"
    },
    "902": {
      "name": "Numbers At Most N Given Digit Set",
      "slug": "numbers-at-most-n-given-digit-set",
      "level": "Hard"
    },
    "904": {
      "name": "Fruit Into Baskets",
      "slug": "fruit-into-baskets",
      "level": "Medium"
    },
    "905": {
      "name": "Sort Array By Parity",
      "slug": "sort-array-by-parity",
      "level": "Easy"
    },
    "907": {
      "name": "Sum of Subarray Minimums",
      "slug": "sum-of-subarray-minimums",
      "level": "Medium"
    },
    "909": {
      "name": "Snakes and Ladders",
      "slug": "snakes-and-ladders",
      "level": "Medium"
    },
    "917": {
      "name": "Reverse Only Letters",
      "slug": "reverse-only-letters",
      "level": "Easy"
    },
    "918": {
      "name": "Maximum Sum Circular Subarray",
      "slug": "maximum-sum-circular-subarray",
      "level": "Medium",
      "keywords": "kadane circular array"
    },
    "920": {
      "name": "Number of Music Playlists",
      "slug": "number-of-music-playlists",
      "level": "Hard"
    },
    "921": {
      "name": "Minimum Add to Make Parentheses Valid",
      "slug": "minimum-add-to-make-parentheses-valid",
      "level": "Medium"
    },
    "922": {
      "name": "Sort Array By Parity II",
      "slug": "sort-array-by-parity-ii",
      "level": "Easy"
    },
    "929": {
      "name": "Unique Email Addresses",
      "slug": "unique-email-addresses",
      "level": "Easy"
    },
    "930": {
      "name": "Binary Subarrays With Sum",
      "slug": "binary-subarrays-with-sum",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap prefix sum sliding window"
    },
    "931": {
      "name": "Minimum Falling Path Sum",
      "slug": "minimum-falling-path-sum",
      "level": "Medium"
    },
    "933": {
      "name": "Number of Recent Calls",
      "slug": "number-of-recent-calls",
      "level": "Easy"
    },
    "934": {
      "name": "Shortest Bridge",
      "slug": "shortest-bridge",
      "level": "Medium"
    },
    "938": {
      "name": "Range Sum of BST",
      "slug": "range-sum-of-bst",
      "level": "Easy"
    },
    "946": {
      "name": "Validate Stack Sequences",
      "slug": "validate-stack-sequences",
      "level": "Medium"
    },
    "950": {
      "name": "Reveal Cards In Increasing Order",
      "slug": "reveal-cards-in-increasing-order",
      "level": "Medium"
    },
    "953": {
      "name": "Verifying an Alien Dictionary",
      "slug": "verifying-an-alien-dictionary",
      "level": "Easy"
    },
    "958": {
      "name": "Check Completeness of a Binary Tree",
      "slug": "check-completeness-of-a-binary-tree",
      "level": "Medium"
    },
    "965": {
      "name": "Univalued Binary Tree",
      "slug": "univalued-binary-tree",
      "level": "Easy"
    },
    "968": {
      "name": "Binary Tree Cameras",
      "slug": "binary-tree-cameras",
      "level": "Hard"
    },
    "973": {
      "name": "K Closest Points to Origin",
      "slug": "k-closest-points-to-origin",
      "level": "Medium"
    },
    "974": {
      "name": "Subarray Sums Divisible by K",
      "slug": "subarray-sums-divisible-by-k",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap"
    },
    "975": {
      "name": "Odd Even Jump",
      "slug": "odd-even-jump",
      "level": "Hard"
    },
    "976": {
      "name": "Largest Perimeter Triangle",
      "slug": "largest-perimeter-triangle",
      "level": "Easy"
    },
    "977": {
      "name": "Squares of a Sorted Array",
      "slug": "squares-of-a-sorted-array",
      "level": "Easy"
    },
    "978": {
      "name": "Longest Turbulent Subarray",
      "slug": "longest-turbulent-subarray",
      "level": "Medium"
    },
    "979": {
      "name": "Distribute Coins in Binary Tree",
      "slug": "distribute-coins-in-binary-tree",
      "level": "Medium"
    },
    "980": {
      "name": "Unique Paths III",
      "slug": "unique-paths-iii",
      "level": "Hard"
    },
    "981": {
      "name": "Time Based Key-Value Store",
      "slug": "time-based-key-value-store",
      "level": "Medium"
    },
    "983": {
      "name": "Minimum Cost For Tickets",
      "slug": "minimum-cost-for-tickets",
      "level": "Medium"
    },
    "986": {
      "name": "Interval List Intersections",
      "slug": "interval-list-intersections",
      "level": "Medium"
    },
    "987": {
      "name": "Vertical Order Traversal of a Binary Tree",
      "slug": "vertical-order-traversal-of-a-binary-tree",
      "level": "Hard"
    },
    "989": {
      "name": "Add to Array-Form of Integer",
      "slug": "add-to-array-form-of-integer",
      "level": "Easy"
    },
    "990": {
      "name": "Satisfiability of Equality Equations",
      "slug": "satisfiability-of-equality-equations",
      "level": "Medium"
    },
    "992": {
      "name": "Subarrays with K Different Integers",
      "slug": "subarrays-with-k-different-integers",
      "level": "Hard",
      "keywords": "sliding window hashing frequency"
    },
    "993": {
      "name": "Cousins in Binary Tree",
      "slug": "cousins-in-binary-tree",
      "level": "Easy"
    },
    "994": {
      "name": "Rotting Oranges",
      "slug": "rotting-oranges",
      "level": "Medium"
    },
    "997": {
      "name": "Find the Town Judge",
      "slug": "find-the-town-judge",
      "level": "Easy"
    },
    "1000": {
      "name": "Minimum Cost to Merge Stones",
      "slug": "minimum-cost-to-merge-stones",
      "level": "Hard"
    },
    "1004": {
      "name": "Max Consecutive Ones III",
      "slug": "max-consecutive-ones-iii",
      "level": "Medium"
    },
    "1008": {
      "name": "Construct Binary Search Tree from Preorder Traversal",
      "slug": "construct-binary-search-tree-from-preorder-traversal",
      "level": "Medium"
    },
    "1009": {
      "name": "Complement of Base 10 Integer",
      "slug": "complement-of-base-10-integer",
      "level": "Easy"
    },
    "1010": {
      "name": "Pairs of Songs With Total Durations Divisible by 60",
      "slug": "pairs-of-songs-with-total-durations-divisible-by-60",
      "level": "Medium"
    },
    "1011": {
      "name": "Capacity To Ship Packages Within D Days",
      "slug": "capacity-to-ship-packages-within-d-days",
      "level": "Medium"
    },
    "1019": {
      "name": "Next Greater Node In Linked List",
      "slug": "next-greater-node-in-linked-list",
      "level": "Medium"
    },
    "1020": {
      "name": "Number of Enclaves",
      "slug": "number-of-enclaves",
      "level": "Medium"
    },
    "1021": {
      "name": "Remove Outermost Parentheses",
      "slug": "remove-outermost-parentheses",
      "level": "Easy"
    },
    "1027": {
      "name": "Longest Arithmetic Subsequence",
      "slug": "longest-arithmetic-subsequence",
      "level": "Medium"
    },
    "1029": {
      "name": "Two City Scheduling",
      "slug": "two-city-scheduling",
      "level": "Medium"
    },
    "1035": {
      "name": "Uncrossed Lines",
      "slug": "uncrossed-lines",
      "level": "Medium"
    },
    "1038": {
      "name": "Binary Search Tree to Greater Sum Tree",
      "slug": "binary-search-tree-to-greater-sum-tree",
      "level": "Medium"
    },
    "1039": {
      "name": "Minimum Score Triangulation of Polygon",
      "slug": "minimum-score-triangulation-of-polygon",
      "level": "Medium"
    },
    "1044": {
      "name": "Longest Duplicate Substring",
      "slug": "longest-duplicate-substring",
      "level": "Hard",
      "keywords": "binary search rolling hash"
    },
    "1046": {
      "name": "Last Stone Weight",
      "slug": "last-stone-weight",
      "level": "Easy"
    },
    "1047": {
      "name": "Remove All Adjacent Duplicates In String",
      "slug": "remove-all-adjacent-duplicates-in-string",
      "level": "Easy"
    },
    "1048": {
      "name": "Longest String Chain",
      "slug": "longest-string-chain",
      "level": "Medium"
    },
    "1049": {
      "name": "Last Stone Weight II",
      "slug": "last-stone-weight-ii",
      "level": "Medium"
    },
    "1051": {
      "name": "Height Checker",
      "slug": "height-checker",
      "level": "Easy"
    },
    "1052": {
      "name": "Grumpy Bookstore Owner",
      "slug": "grumpy-bookstore-owner",
      "level": "Medium"
    },
    "1071": {
      "name": "Greatest Common Divisor of Strings",
      "slug": "greatest-common-divisor-of-strings",
      "level": "Easy"
    },
    "1074": {
      "name": "Number of Submatrices That Sum to Target",
      "slug": "number-of-submatrices-that-sum-to-target",
      "level": "Hard",
      "keywords": "prefix sum hashing hashmap matrix"
    },
    "1079": {
      "name": "Letter Tile Possibilities",
      "slug": "letter-tile-possibilities",
      "level": "Medium"
    },
    "1081": {
      "name": "Smallest Subsequence of Distinct Characters",
      "slug": "smallest-subsequence-of-distinct-characters",
      "level": "Medium"
    },
    "1091": {
      "name": "Shortest Path in Binary Matrix",
      "slug": "shortest-path-in-binary-matrix",
      "level": "Medium"
    },
    "1094": {
      "name": "Car Pooling",
      "slug": "car-pooling",
      "level": "Medium"
    },
    "1109": {
      "name": "Corporate Flight Bookings",
      "slug": "corporate-flight-bookings",
      "level": "Medium"
    },
    "1110": {
      "name": "Delete Nodes And Return Forest",
      "slug": "delete-nodes-and-return-forest",
      "level": "Medium"
    },
    "1123": {
      "name": "Lowest Common Ancestor of Deepest Leaves",
      "slug": "lowest-common-ancestor-of-deepest-leaves",
      "level": "Medium"
    },
    "1129": {
      "name": "Shortest Path with Alternating Colors",
      "slug": "shortest-path-with-alternating-colors",
      "level": "Medium"
    },
    "1130": {
      "name": "Minimum Cost Tree From Leaf Values",
      "slug": "minimum-cost-tree-from-leaf-values",
      "level": "Medium"
    },
    "1137": {
      "name": "N-th Tribonacci Number",
      "slug": "n-th-tribonacci-number",
      "level": "Easy"
    },
    "1140": {
      "name": "Stone Game II",
      "slug": "stone-game-ii",
      "level": "Medium"
    },
    "1143": {
      "name": "Longest Common Subsequence",
      "slug": "longest-common-subsequence",
      "level": "Medium"
    },
    "1146": {
      "name": "Snapshot Array",
      "slug": "snapshot-array",
      "level": "Medium"
    },
    "1155": {
      "name": "Number of Dice Rolls With Target Sum",
      "slug": "number-of-dice-rolls-with-target-sum",
      "level": "Medium"
    },
    "1160": {
      "name": "Find Words That Can Be Formed by Characters",
      "slug": "find-words-that-can-be-formed-by-characters",
      "level": "Easy"
    },
    "1161": {
      "name": "Maximum Level Sum of a Binary Tree",
      "slug": "maximum-level-sum-of-a-binary-tree",
      "level": "Medium"
    },
    "1171": {
      "name": "Remove Zero Sum Consecutive Nodes from Linked List",
      "slug": "remove-zero-sum-consecutive-nodes-from-linked-list",
      "level": "Medium"
    },
    "1186": {
      "name": "Maximum Subarray Sum with One Deletion",
      "slug": "maximum-subarray-sum-with-one-deletion",
      "level": "Medium"
    },
    "1189": {
      "name": "Maximum Number of Balloons",
      "slug": "maximum-number-of-balloons",
      "level": "Easy"
    },
    "1190": {
      "name": "Reverse Substrings Between Each Pair of Parentheses",
      "slug": "reverse-substrings-between-each-pair-of-parentheses",
      "level": "Medium"
    },
    "1206": {
      "name": "Design Skiplist",
      "slug": "design-skiplist",
      "level": "Hard"
    },
    "1207": {
      "name": "Unique Number of Occurrences",
      "slug": "unique-number-of-occurrences",
      "level": "Easy"
    },
    "1208": {
      "name": "Get Equal Substrings Within Budget",
      "slug": "get-equal-substrings-within-budget",
      "level": "Medium"
    },
    "1218": {
      "name": "Longest Arithmetic Subsequence of Given Difference",
      "slug": "longest-arithmetic-subsequence-of-given-difference",
      "level": "Medium"
    },
    "1219": {
      "name": "Path with Maximum Gold",
      "slug": "path-with-maximum-gold",
      "level": "Medium"
    },
    "1227": {
      "name": "Airplane Seat Assignment Probability",
      "slug": "airplane-seat-assignment-probability",
      "level": "Medium"
    },
    "1232": {
      "name": "Check If It Is a Straight Line",
      "slug": "check-if-it-is-a-straight-line",
      "level": "Easy"
    },
    "1235": {
      "name": "Maximum Profit in Job Scheduling",
      "slug": "maximum-profit-in-job-scheduling",
      "level": "Hard"
    },
    "1239": {
      "name": "Maximum Length of a Concatenated String with Unique Characters",
      "slug": "maximum-length-of-a-concatenated-string-with-unique-characters",
      "level": "Medium"
    },
    "1248": {
      "name": "Count Number of Nice Subarrays",
      "slug": "count-number-of-nice-subarrays",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap prefix sum sliding window"
    },
    "1249": {
      "name": "Minimum Remove to Make Valid Parentheses",
      "slug": "minimum-remove-to-make-valid-parentheses",
      "level": "Medium"
    },
    "1254": {
      "name": "Number of Closed Islands",
      "slug": "number-of-closed-islands",
      "level": "Medium"
    },
    "1260": {
      "name": "Shift 2D Grid",
      "slug": "shift-2d-grid",
      "level": "Easy"
    },
    "1268": {
      "name": "Search Suggestions System",
      "slug": "search-suggestions-system",
      "level": "Medium"
    },
    "1269": {
      "name": "Number of Ways to Stay in the Same Place After Some Steps",
      "slug": "number-of-ways-to-stay-in-the-same-place-after-some-steps",
      "level": "Hard"
    },
    "1277": {
      "name": "Count Square Submatrices with All Ones",
      "slug": "count-square-submatrices-with-all-ones",
      "level": "Medium"
    },
    "1283": {
      "name": "Find the Smallest Divisor Given a Threshold",
      "slug": "find-the-smallest-divisor-given-a-threshold",
      "level": "Medium"
    },
    "1288": {
      "name": "Remove Covered Intervals",
      "slug": "remove-covered-intervals",
      "level": "Medium"
    },
    "1290": {
      "name": "Convert Binary Number in a Linked List to Integer",
      "slug": "convert-binary-number-in-a-linked-list-to-integer",
      "level": "Easy"
    },
    "1295": {
      "name": "Find Numbers with Even Number of Digits",
      "slug": "find-numbers-with-even-number-of-digits",
      "level": "Easy"
    },
    "1306": {
      "name": "Jump Game III",
      "slug": "jump-game-iii",
      "level": "Medium"
    },
    "1312": {
      "name": "Minimum Insertion Steps to Make a String Palindrome",
      "slug": "minimum-insertion-steps-to-make-a-string-palindrome",
      "level": "Hard"
    },
    "1316": {
      "name": "Distinct Echo Substrings",
      "slug": "distinct-echo-substrings",
      "level": "Hard"
    },
    "1318": {
      "name": "Minimum Flips to Make a OR b Equal to c",
      "slug": "minimum-flips-to-make-a-or-b-equal-to-c",
      "level": "Medium"
    },
    "1319": {
      "name": "Number of Operations to Make Network Connected",
      "slug": "number-of-operations-to-make-network-connected",
      "level": "Medium"
    },
    "1325": {
      "name": "Delete Leaves With a Given Value",
      "slug": "delete-leaves-with-a-given-value",
      "level": "Medium"
    },
    "1332": {
      "name": "Remove Palindromic Subsequences",
      "slug": "remove-palindromic-subsequences",
      "level": "Easy"
    },
    "1334": {
      "name": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
      "slug": "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
      "level": "Medium"
    },
    "1335": {
      "name": "Minimum Difficulty of a Job Schedule",
      "slug": "minimum-difficulty-of-a-job-schedule",
      "level": "Hard"
    },
    "1337": {
      "name": "The K Weakest Rows in a Matrix",
      "slug": "the-k-weakest-rows-in-a-matrix",
      "level": "Easy"
    },
    "1343": {
      "name": "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold",
      "slug": "number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold",
      "level": "Medium"
    },
    "1347": {
      "name": "Minimum Number of Steps to Make Two Strings Anagram",
      "slug": "minimum-number-of-steps-to-make-two-strings-anagram",
      "level": "Medium"
    },
    "1351": {
      "name": "Count Negative Numbers in a Sorted Matrix",
      "slug": "count-negative-numbers-in-a-sorted-matrix",
      "level": "Easy"
    },
    "1356": {
      "name": "Sort Integers by The Number of 1 Bits",
      "slug": "sort-integers-by-the-number-of-1-bits",
      "level": "Easy"
    },
    "1358": {
      "name": "Number of Substrings Containing All Three Characters",
      "slug": "number-of-substrings-containing-all-three-characters",
      "level": "Medium"
    },
    "1359": {
      "name": "Count All Valid Pickup and Delivery Options",
      "slug": "count-all-valid-pickup-and-delivery-options",
      "level": "Hard"
    },
    "1365": {
      "name": "How Many Numbers Are Smaller Than the Current Number",
      "slug": "how-many-numbers-are-smaller-than-the-current-number",
      "level": "Easy"
    },
    "1371": {
      "name": "Find the Longest Substring Containing Vowels in Even Counts",
      "slug": "find-the-longest-substring-containing-vowels-in-even-counts",
      "level": "Medium",
      "keywords": "prefix bitmask hashing"
    },
    "1379": {
      "name": "Find a Corresponding Node of a Binary Tree in a Clone of That Tree",
      "slug": "find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree",
      "level": "Easy"
    },
    "1381": {
      "name": "Design a Stack With Increment Operation",
      "slug": "design-a-stack-with-increment-operation",
      "level": "Medium"
    },
    "1389": {
      "name": "Create Target Array in the Given Order",
      "slug": "create-target-array-in-the-given-order",
      "level": "Easy"
    },
    "1392": {
      "name": "Longest Happy Prefix",
      "slug": "longest-happy-prefix",
      "level": "Hard"
    },
    "1405": {
      "name": "Longest Happy String",
      "slug": "longest-happy-string",
      "level": "Medium"
    },
    "1406": {
      "name": "Stone Game III",
      "slug": "stone-game-iii",
      "level": "Hard"
    },
    "1415": {
      "name": "The k-th Lexicographical String of All Happy Strings of Length n",
      "slug": "the-k-th-lexicographical-string-of-all-happy-strings-of-length-n",
      "level": "Medium"
    },
    "1417": {
      "name": "Reformat The String",
      "slug": "reformat-the-string",
      "level": "Easy"
    },
    "1422": {
      "name": "Maximum Score After Splitting a String",
      "slug": "maximum-score-after-splitting-a-string",
      "level": "Easy"
    },
    "1423": {
      "name": "Maximum Points You Can Obtain from Cards",
      "slug": "maximum-points-you-can-obtain-from-cards",
      "level": "Medium",
      "keywords": "prefix sum sliding window"
    },
    "1425": {
      "name": "Constrained Subsequence Sum",
      "slug": "constrained-subsequence-sum",
      "level": "Hard"
    },
    "1431": {
      "name": "Kids With the Greatest Number of Candies",
      "slug": "kids-with-the-greatest-number-of-candies",
      "level": "Easy"
    },
    "1438": {
      "name": "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
      "slug": "longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit",
      "level": "Medium"
    },
    "1448": {
      "name": "Count Good Nodes in Binary Tree",
      "slug": "count-good-nodes-in-binary-tree",
      "level": "Medium"
    },
    "1456": {
      "name": "Maximum Number of Vowels in a Substring of Given Length",
      "slug": "maximum-number-of-vowels-in-a-substring-of-given-length",
      "level": "Medium"
    },
    "1464": {
      "name": "Maximum Product of Two Elements in an Array",
      "slug": "maximum-product-of-two-elements-in-an-array",
      "level": "Easy"
    },
    "1470": {
      "name": "Shuffle the Array",
      "slug": "shuffle-the-array",
      "level": "Easy"
    },
    "1472": {
      "name": "Design Browser History",
      "slug": "design-browser-history",
      "level": "Medium"
    },
    "1475": {
      "name": "Final Prices With a Special Discount in a Shop",
      "slug": "final-prices-with-a-special-discount-in-a-shop",
      "level": "Easy"
    },
    "1478": {
      "name": "Allocate Mailboxes",
      "slug": "allocate-mailboxes",
      "level": "Hard"
    },
    "1480": {
      "name": "Running Sum of 1d Array",
      "slug": "running-sum-of-1d-array",
      "level": "Easy"
    },
    "1482": {
      "name": "Minimum Number of Days to Make m Bouquets",
      "slug": "minimum-number-of-days-to-make-m-bouquets",
      "level": "Medium"
    },
    "1483": {
      "name": "Kth Ancestor of a Tree Node",
      "slug": "kth-ancestor-of-a-tree-node",
      "level": "Hard"
    },
    "1486": {
      "name": "XOR Operation in an Array",
      "slug": "xor-operation-in-an-array",
      "level": "Easy"
    },
    "1493": {
      "name": "Longest Subarray of 1's After Deleting One Element",
      "slug": "longest-subarray-of-1s-after-deleting-one-element",
      "level": "Medium"
    },
    "1494": {
      "name": "Parallel Courses II",
      "slug": "parallel-courses-ii",
      "level": "Hard"
    },
    "1512": {
      "name": "Number of Good Pairs",
      "slug": "number-of-good-pairs",
      "level": "Easy"
    },
    "1514": {
      "name": "Path with Maximum Probability",
      "slug": "path-with-maximum-probability",
      "level": "Medium"
    },
    "1523": {
      "name": "Count Odd Numbers in an Interval Range",
      "slug": "count-odd-numbers-in-an-interval-range",
      "level": "Easy"
    },
    "1539": {
      "name": "Kth Missing Positive Number",
      "slug": "kth-missing-positive-number",
      "level": "Easy"
    },
    "1544": {
      "name": "Make The String Great",
      "slug": "make-the-string-great",
      "level": "Easy"
    },
    "1545": {
      "name": "Find Kth Bit in Nth Binary String",
      "slug": "find-kth-bit-in-nth-binary-string",
      "level": "Medium"
    },
    "1547": {
      "name": "Minimum Cost to Cut a Stick",
      "slug": "minimum-cost-to-cut-a-stick",
      "level": "Hard"
    },
    "1557": {
      "name": "Minimum Number of Vertices to Reach All Nodes",
      "slug": "minimum-number-of-vertices-to-reach-all-nodes",
      "level": "Medium"
    },
    "1572": {
      "name": "Matrix Diagonal Sum",
      "slug": "matrix-diagonal-sum",
      "level": "Easy"
    },
    "1584": {
      "name": "Min Cost to Connect All Points",
      "slug": "min-cost-to-connect-all-points",
      "level": "Medium"
    },
    "1611": {
      "name": "Minimum One Bit Operations to Make Integers Zero",
      "slug": "minimum-one-bit-operations-to-make-integers-zero",
      "level": "Hard"
    },
    "1624": {
      "name": "Largest Substring Between Two Equal Characters",
      "slug": "largest-substring-between-two-equal-characters",
      "level": "Easy"
    },
    "1631": {
      "name": "Path With Minimum Effort",
      "slug": "path-with-minimum-effort",
      "level": "Medium"
    },
    "1636": {
      "name": "Sort Array by Increasing Frequency",
      "slug": "sort-array-by-increasing-frequency",
      "level": "Easy"
    },
    "1637": {
      "name": "Widest Vertical Area Between Two Points Containing No Points",
      "slug": "widest-vertical-area-between-two-points-containing-no-points",
      "level": "Easy"
    },
    "1642": {
      "name": "Furthest Building You Can Reach",
      "slug": "furthest-building-you-can-reach",
      "level": "Medium"
    },
    "1649": {
      "name": "Create Sorted Array through Instructions",
      "slug": "create-sorted-array-through-instructions",
      "level": "Hard"
    },
    "1658": {
      "name": "Minimum Operations to Reduce X to Zero",
      "slug": "minimum-operations-to-reduce-x-to-zero",
      "level": "Medium",
      "keywords": "prefix sum hashing hashmap prefix sum sliding window"
    },
    "1668": {
      "name": "Maximum Repeating Substring",
      "slug": "maximum-repeating-substring",
      "level": "Easy"
    },
    "1669": {
      "name": "Merge In Between Linked Lists",
      "slug": "merge-in-between-linked-lists",
      "level": "Medium"
    },
    "1670": {
      "name": "Design Front Middle Back Queue",
      "slug": "design-front-middle-back-queue",
      "level": "Medium"
    },
    "1672": {
      "name": "Richest Customer Wealth",
      "slug": "richest-customer-wealth",
      "level": "Easy"
    },
    "1695": {
      "name": "Maximum Erasure Value",
      "slug": "maximum-erasure-value",
      "level": "Medium",
      "keywords": "sliding window hashing frequency"
    },
    "1696": {
      "name": "Jump Game VI",
      "slug": "jump-game-vi",
      "level": "Medium"
    },
    "1700": {
      "name": "Number of Students Unable to Eat Lunch",
      "slug": "number-of-students-unable-to-eat-lunch",
      "level": "Easy"
    },
    "1704": {
      "name": "Determine if String Halves Are Alike",
      "slug": "determine-if-string-halves-are-alike",
      "level": "Easy"
    },
    "1710": {
      "name": "Maximum Units on a Truck",
      "slug": "maximum-units-on-a-truck",
      "level": "Easy"
    },
    "1720": {
      "name": "Decode XORed Array",
      "slug": "decode-xored-array",
      "level": "Easy"
    },
    "1721": {
      "name": "Swapping Nodes in a Linked List",
      "slug": "swapping-nodes-in-a-linked-list",
      "level": "Medium"
    },
    "1732": {
      "name": "Find the Highest Altitude",
      "slug": "find-the-highest-altitude",
      "level": "Easy"
    },
    "1749": {
      "name": "Maximum Absolute Sum of Any Subarray",
      "slug": "maximum-absolute-sum-of-any-subarray",
      "level": "Medium"
    },
    "1768": {
      "name": "Merge Strings Alternately",
      "slug": "merge-strings-alternately",
      "level": "Easy"
    },
    "1791": {
      "name": "Find Center of Star Graph",
      "slug": "find-center-of-star-graph",
      "level": "Easy"
    },
    "1822": {
      "name": "Sign of the Product of an Array",
      "slug": "sign-of-the-product-of-an-array",
      "level": "Easy"
    },
    "1823": {
      "name": "Find the Winner of the Circular Game",
      "slug": "find-the-winner-of-the-circular-game",
      "level": "Medium"
    },
    "1827": {
      "name": "Minimum Operations to Make the Array Increasing",
      "slug": "minimum-operations-to-make-the-array-increasing",
      "level": "Easy"
    },
    "1834": {
      "name": "Single-Threaded CPU",
      "slug": "single-threaded-cpu",
      "level": "Medium"
    },
    "1854": {
      "name": "Maximum Population Year",
      "slug": "maximum-population-year",
      "level": "Easy"
    },
    "1876": {
      "name": "Substrings of Size Three with Distinct Characters",
      "slug": "substrings-of-size-three-with-distinct-characters",
      "level": "Easy"
    },
    "1879": {
      "name": "Minimum XOR Sum of Two Arrays",
      "slug": "minimum-xor-sum-of-two-arrays",
      "level": "Hard"
    },
    "1913": {
      "name": "Maximum Product Difference Between Two Pairs",
      "slug": "maximum-product-difference-between-two-pairs",
      "level": "Easy"
    },
    "1920": {
      "name": "Build Array from Permutation",
      "slug": "build-array-from-permutation",
      "level": "Easy"
    },
    "1922": {
      "name": "Count Good Numbers",
      "slug": "count-good-numbers",
      "level": "Medium"
    },
    "1960": {
      "name": "Maximum Product of the Length of Two Palindromic Substrings",
      "slug": "maximum-product-of-the-length-of-two-palindromic-substrings",
      "level": "Hard"
    },
    "1962": {
      "name": "Remove Stones to Minimize the Total",
      "slug": "remove-stones-to-minimize-the-total",
      "level": "Medium"
    },
    "1963": {
      "name": "Minimum Number of Swaps to Make the String Balanced",
      "slug": "minimum-number-of-swaps-to-make-the-string-balanced",
      "level": "Medium"
    },
    "1971": {
      "name": "Find if Path Exists in Graph",
      "slug": "find-if-path-exists-in-graph",
      "level": "Easy"
    },
    "1979": {
      "name": "Find Greatest Common Divisor of Array",
      "slug": "find-greatest-common-divisor-of-array",
      "level": "Easy"
    },
    "1986": {
      "name": "Minimum Number of Work Sessions to Finish the Tasks",
      "slug": "minimum-number-of-work-sessions-to-finish-the-tasks",
      "level": "Medium"
    },
    "1991": {
      "name": "Find the Middle Index in Array",
      "slug": "find-the-middle-index-in-array",
      "level": "Easy"
    },
    "2000": {
      "name": "Reverse Prefix of Word",
      "slug": "reverse-prefix-of-word",
      "level": "Easy"
    },
    "2022": {
      "name": "Convert 1D Array Into 2D Array",
      "slug": "convert-1d-array-into-2d-array",
      "level": "Easy"
    },
    "2024": {
      "name": "Maximize the Confusion of an Exam",
      "slug": "maximize-the-confusion-of-an-exam",
      "level": "Medium"
    },
    "2057": {
      "name": "Smallest Index With Equal Value",
      "slug": "smallest-index-with-equal-value",
      "level": "Easy"
    },
    "2073": {
      "name": "Time Needed to Buy Tickets",
      "slug": "time-needed-to-buy-tickets",
      "level": "Easy"
    },
    "2085": {
      "name": "Count Common Words With One Occurrence",
      "slug": "count-common-words-with-one-occurrence",
      "level": "Easy"
    },
    "2095": {
      "name": "Delete the Middle Node of a Linked List",
      "slug": "delete-the-middle-node-of-a-linked-list",
      "level": "Medium"
    },
    "2096": {
      "name": "Step-By-Step Directions From a Binary Tree Node to Another",
      "slug": "step-by-step-directions-from-a-binary-tree-node-to-another",
      "level": "Medium"
    },
    "2108": {
      "name": "Find First Palindromic String in the Array",
      "slug": "find-first-palindromic-string-in-the-array",
      "level": "Easy"
    },
    "2129": {
      "name": "Capitalize the Title",
      "slug": "capitalize-the-title",
      "level": "Easy"
    },
    "2130": {
      "name": "Maximum Twin Sum of a Linked List",
      "slug": "maximum-twin-sum-of-a-linked-list",
      "level": "Medium"
    },
    "2161": {
      "name": "Partition Array According to Given Pivot",
      "slug": "partition-array-according-to-given-pivot",
      "level": "Medium"
    },
    "2181": {
      "name": "Merge Nodes in Between Zeros",
      "slug": "merge-nodes-in-between-zeros",
      "level": "Medium"
    },
    "2208": {
      "name": "Minimum Operations to Halve Array Sum",
      "slug": "minimum-operations-to-halve-array-sum",
      "level": "Medium"
    },
    "2215": {
      "name": "Find the Difference of Two Arrays",
      "slug": "find-the-difference-of-two-arrays",
      "level": "Easy"
    },
    "2220": {
      "name": "Minimum Bit Flips to Convert Number",
      "slug": "minimum-bit-flips-to-convert-number",
      "level": "Easy"
    },
    "2223": {
      "name": "Sum of Scores of Built Strings",
      "slug": "sum-of-scores-of-built-strings",
      "level": "Hard"
    },
    "2296": {
      "name": "Design a Text Editor",
      "slug": "design-a-text-editor",
      "level": "Hard"
    },
    "2300": {
      "name": "Successful Pairs of Spells and Potions",
      "slug": "successful-pairs-of-spells-and-potions",
      "level": "Medium"
    },
    "2305": {
      "name": "Fair Distribution of Cookies",
      "slug": "fair-distribution-of-cookies",
      "level": "Medium"
    },
    "2331": {
      "name": "Evaluate Boolean Binary Tree",
      "slug": "evaluate-boolean-binary-tree",
      "level": "Easy"
    },
    "2351": {
      "name": "First Letter to Appear Twice",
      "slug": "first-letter-to-appear-twice",
      "level": "Easy"
    },
    "2379": {
      "name": "Minimum Recolors to Get K Consecutive Black Blocks",
      "slug": "minimum-recolors-to-get-k-consecutive-black-blocks",
      "level": "Easy"
    },
    "2381": {
      "name": "Shifting Letters II",
      "slug": "shifting-letters-ii",
      "level": "Medium"
    },
    "2390": {
      "name": "Removing Stars From a String",
      "slug": "removing-stars-from-a-string",
      "level": "Medium"
    },
    "2398": {
      "name": "Maximum Number of Robots Within Budget",
      "slug": "maximum-number-of-robots-within-budget",
      "level": "Hard"
    },
    "2407": {
      "name": "Longest Increasing Subsequence II",
      "slug": "longest-increasing-subsequence-ii",
      "level": "Hard"
    },
    "2413": {
      "name": "Smallest Even Multiple",
      "slug": "smallest-even-multiple",
      "level": "Easy"
    },
    "2415": {
      "name": "Reverse Odd Levels of Binary Tree",
      "slug": "reverse-odd-levels-of-binary-tree",
      "level": "Medium"
    },
    "2429": {
      "name": "Minimize XOR",
      "slug": "minimize-xor",
      "level": "Medium"
    },
    "2447": {
      "name": "Number of Subarrays With GCD Equal to K",
      "slug": "number-of-subarrays-with-gcd-equal-to-k",
      "level": "Medium"
    },
    "2461": {
      "name": "Maximum Sum of Distinct Subarrays With Length K",
      "slug": "maximum-sum-of-distinct-subarrays-with-length-k",
      "level": "Medium",
      "keywords": "sliding window hashing frequency"
    },
    "2574": {
      "name": "Left and Right Sum Differences",
      "slug": "left-and-right-sum-differences",
      "level": "Easy"
    },
    "2824": {
      "name": "Count Pairs Whose Sum is Less than Target",
      "slug": "count-pairs-whose-sum-is-less-than-target",
      "level": "Easy"
    }
  }
};
