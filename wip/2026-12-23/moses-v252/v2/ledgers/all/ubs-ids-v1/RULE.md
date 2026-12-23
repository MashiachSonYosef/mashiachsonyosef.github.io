# UBS meanings, v0.9.2 to v0.9.4: the rule

23 December 2026 AD. Corpus lane (Moses). Written after the two files were looked at and before the builder.

UBS numbers its entries again in each version, so a number says nothing across the two. This map joins them by what the entry says.

1. One line for each meaning (`LEXMeanings`) of `UBSHebrewDic-v0.9.2-en.JSON`, in the file's order, with the id of the meaning of `UBSHebrewDic-v0.9.4-en.JSON` that is the same one, or null.
2. **What is compared** is the source's own text, with two things set aside: a run of spaces of any kind counts as one space, and a holam written before its vav counts as written after it. The two versions differ in both and nothing is meant by it.
3. **The entry first.** Two entries are the same when the headword is the same and the set of Strong's numbers is the same. Where an entry of v0.9.2 has a person's name in place of its Strong's numbers, the headword alone decides, if one entry of v0.9.4 has it. If no entry is the same, every meaning in it goes to null.
4. **Then the meaning, inside the entry.** Three passes. A meaning that is joined in one pass is out of the next, on both sides.
   - first: the definition and the glosses are the same;
   - second: the definition is the same;
   - third: the glosses are the same, all of them in the same order, **and** the two share at least one verse reference. A gloss alone is one or two words, and two meanings of one entry may have the same.
5. Where more than one is the same in a pass, the one that shares the most references is taken. If that does not decide, none is, and the line says so.
6. **A join is one to one.** No two lines name the same meaning of v0.9.4. If two ask for one, the one that shares more references has it.
7. `by` says which pass joined them. `references` counts the references of the one, of the other, and of both together. They are evidence and are written on every joined line.
8. **Null is null.** Where the entry is the same and neither text is, the line may name `candidate`: the meaning not joined to another that shares the most references, if any is shared, with the counts. It is not a join.
9. A second file lists the meanings of v0.9.4 that no line names.
10. The check: a second script in another language makes both files again from this rule.
