# A store of questions after a merge

The questions that wait for the user are kept in `_rusu/questions.json`, and only the `rusu questions` commands write it. A merge is the one moment it is mended by hand.

A merge of two branches can meet in `_rusu/questions.json`. Keep the questions of both sides, each as its side left it. A question that one side resolved stays resolved.

Two branches that each raise a question can draw the same id. The merged store then holds that id twice, and every `rusu questions` command refuses the store until one of the two is gone. Delete one of the two when they are one question. Otherwise give one an id that no store holds, which the refusal names.
