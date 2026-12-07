/**
 * The curriculum, in order. To add a lesson: create its file, import it here,
 * and put it in the right level's list. Order in the list = order on the map.
 *
 * This file pulls in every lesson's full content, so the app never imports it directly:
 * `npm run gen:catalog` (run automatically before dev and build) writes the small
 * `catalog.ts` the app uses, and each lesson's content loads only when it is opened.
 * The Node scripts (verify, gen:catalog) import this file.
 */
import type { Lesson, LevelId } from "./types.ts";

import printVariables from "./level1/01-print-variables.ts";
import dataTypes from "./level1/02-data-types.ts";
import strings from "./level1/03-strings.ts";
import operators from "./level1/04-operators.ts";
import inputOutput from "./level1/05-input-output.ts";
import ifElse from "./level1/06-if-else.ts";
import loops from "./level1/07-loops.ts";
import lists from "./level1/08-lists.ts";
import tuples from "./level1/09-tuples.ts";
import sets from "./level1/10-sets.ts";
import dictionaries from "./level1/11-dictionaries.ts";
import functions from "./level1/12-functions.ts";
import projectGuessCalc from "./level1/13-project-guess-calc.ts";

import scope from "./level2/01-scope.ts";
import comprehensions from "./level2/02-comprehensions.ts";
import errorHandling from "./level2/03-error-handling.ts";
import lambdaMapFilter from "./level2/04-lambda-map-filter.ts";
import modules from "./level2/05-modules.ts";
import fileHandling from "./level2/06-file-handling.ts";
import classesObjects from "./level2/07-classes-objects.ts";
import inheritance from "./level2/08-inheritance.ts";
import dunderMethods from "./level2/09-dunder-methods.ts";
import formattingRegex from "./level2/10-formatting-regex.ts";
import projectExpenseTracker from "./level2/11-project-expense-tracker.ts";

import argsKwargs from "./level3/01-args-kwargs.ts";
import recursion from "./level3/02-recursion.ts";
import iteratorsGenerators from "./level3/03-iterators-generators.ts";
import decorators from "./level3/04-decorators.ts";
import closures from "./level3/05-closures.ts";
import contextManagers from "./level3/06-context-managers.ts";
import dataclassesTypeHints from "./level3/07-dataclasses-type-hints.ts";
import itertoolsFunctools from "./level3/08-itertools-functools.ts";
import asyncioLesson from "./level3/09-asyncio.ts";
import bigO from "./level3/10-big-o.ts";
import projectLibrary from "./level3/11-project-library.ts";

import dsaBigO from "./level4/01-big-o-timing.ts";
import dsaLists from "./level4/02-lists-as-arrays.ts";
import dsaStrings from "./level4/03-strings-join.ts";
import dsaHashMaps from "./level4/04-hash-maps.ts";
import dsaCollections from "./level4/05-collections.ts";
import dsaHeapq from "./level4/06-heapq.ts";
import dsaBisect from "./level4/07-bisect.ts";
import dsaSorting from "./level4/08-sorting-key.ts";
import dsaRecursion from "./level4/09-recursion-limit.ts";
import dsaNodes from "./level4/10-nodes.ts";
import dsaNumbers from "./level4/11-inf-and-ints.ts";
import dsaGrids from "./level4/12-grid-trap.ts";
import dsaReadProblem from "./level4/13-read-a-problem.ts";

const BY_LEVEL: Record<LevelId, Lesson[]> = {
  1: [
    printVariables,
    dataTypes,
    strings,
    operators,
    inputOutput,
    ifElse,
    loops,
    lists,
    tuples,
    sets,
    dictionaries,
    functions,
    projectGuessCalc,
  ],
  2: [
    scope,
    comprehensions,
    errorHandling,
    lambdaMapFilter,
    modules,
    fileHandling,
    classesObjects,
    inheritance,
    dunderMethods,
    formattingRegex,
    projectExpenseTracker,
  ],
  3: [
    argsKwargs,
    recursion,
    iteratorsGenerators,
    decorators,
    closures,
    contextManagers,
    dataclassesTypeHints,
    itertoolsFunctools,
    asyncioLesson,
    bigO,
    projectLibrary,
  ],
  4: [
    dsaBigO,
    dsaLists,
    dsaStrings,
    dsaHashMaps,
    dsaCollections,
    dsaHeapq,
    dsaBisect,
    dsaSorting,
    dsaRecursion,
    dsaNodes,
    dsaNumbers,
    dsaGrids,
    dsaReadProblem,
  ],
};

/** Every lesson, in learning order. */
export const LESSONS: Lesson[] = [...BY_LEVEL[1], ...BY_LEVEL[2], ...BY_LEVEL[3], ...BY_LEVEL[4]];

export function lessonsInLevel(level: LevelId): Lesson[] {
  return BY_LEVEL[level];
}
