import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Bookmark_Key {
  id: UUIDString;
  __typename?: 'Bookmark_Key';
}

export interface Category_Key {
  id: UUIDString;
  __typename?: 'Category_Key';
}

export interface CreateBookmarkData {
  bookmark_insert: Bookmark_Key;
}

export interface CreateCategoryData {
  category_insert: Category_Key;
}

export interface CreateQuestionData {
  question_insert: Question_Key;
}

export interface CreateQuizSessionData {
  quizSession_insert: QuizSession_Key;
}

export interface CreateUserAnswerData {
  userAnswer_insert: UserAnswer_Key;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteBookmarkData {
  bookmark_delete?: Bookmark_Key | null;
}

export interface DeleteCategoryData {
  category_delete?: Category_Key | null;
}

export interface DeleteQuestionData {
  question_delete?: Question_Key | null;
}

export interface DeleteQuizSessionData {
  quizSession_delete?: QuizSession_Key | null;
}

export interface DeleteUserAnswerData {
  userAnswer_delete?: UserAnswer_Key | null;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface GetBookmarkData {
  bookmark?: {
    questionId: UUIDString;
  };
}

export interface GetCategoryData {
  category?: {
    name: string;
  };
}

export interface GetQuestionData {
  question?: {
    text: string;
  };
}

export interface GetQuizSessionData {
  quizSession?: {
    totalScore: number;
  };
}

export interface GetUserAnswerData {
  userAnswer?: {
    isCorrect: boolean;
  };
}

export interface GetUserData {
  user?: {
    username: string;
    email: string;
  };
}

export interface ListAllUsersData {
  users: ({
    username: string;
    currentLevel?: string | null;
  })[];
}

export interface ListCategoriesData {
  categories: ({
    name: string;
  })[];
}

export interface ListMyBookmarksData {
  bookmarks: ({
    questionId: UUIDString;
  })[];
}

export interface ListMySessionsData {
  quizSessions: ({
    totalScore: number;
  })[];
}

export interface ListQuestionsData {
  questions: ({
    text: string;
  })[];
}

export interface ListUserAnswersData {
  userAnswers: ({
    isCorrect: boolean;
  })[];
}

export interface Question_Key {
  id: UUIDString;
  __typename?: 'Question_Key';
}

export interface QuizSession_Key {
  id: UUIDString;
  __typename?: 'QuizSession_Key';
}

export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}

export interface UpdateQuestionData {
  question_update?: Question_Key | null;
}

export interface UpdateQuizSessionData {
  quizSession_update?: QuizSession_Key | null;
}

export interface UpdateUserAnswerData {
  userAnswer_update?: UserAnswer_Key | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UserAnswer_Key {
  id: UUIDString;
  __typename?: 'UserAnswer_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateUserData, undefined>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(): MutationPromise<UpdateUserData, undefined>;
export function updateUser(dc: DataConnect): MutationPromise<UpdateUserData, undefined>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListAllUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllUsersData, undefined>;
  operationName: string;
}
export const listAllUsersRef: ListAllUsersRef;

export function listAllUsers(options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;
export function listAllUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface CreateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateCategoryData, undefined>;
  operationName: string;
}
export const createCategoryRef: CreateCategoryRef;

export function createCategory(): MutationPromise<CreateCategoryData, undefined>;
export function createCategory(dc: DataConnect): MutationPromise<CreateCategoryData, undefined>;

interface UpdateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateCategoryData, undefined>;
  operationName: string;
}
export const updateCategoryRef: UpdateCategoryRef;

export function updateCategory(): MutationPromise<UpdateCategoryData, undefined>;
export function updateCategory(dc: DataConnect): MutationPromise<UpdateCategoryData, undefined>;

interface DeleteCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteCategoryData, undefined>;
  operationName: string;
}
export const deleteCategoryRef: DeleteCategoryRef;

export function deleteCategory(): MutationPromise<DeleteCategoryData, undefined>;
export function deleteCategory(dc: DataConnect): MutationPromise<DeleteCategoryData, undefined>;

interface GetCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCategoryData, undefined>;
  operationName: string;
}
export const getCategoryRef: GetCategoryRef;

export function getCategory(options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, undefined>;
export function getCategory(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, undefined>;

interface ListCategoriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCategoriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCategoriesData, undefined>;
  operationName: string;
}
export const listCategoriesRef: ListCategoriesRef;

export function listCategories(options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;
export function listCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;

interface CreateQuestionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateQuestionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateQuestionData, undefined>;
  operationName: string;
}
export const createQuestionRef: CreateQuestionRef;

export function createQuestion(): MutationPromise<CreateQuestionData, undefined>;
export function createQuestion(dc: DataConnect): MutationPromise<CreateQuestionData, undefined>;

interface UpdateQuestionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateQuestionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateQuestionData, undefined>;
  operationName: string;
}
export const updateQuestionRef: UpdateQuestionRef;

export function updateQuestion(): MutationPromise<UpdateQuestionData, undefined>;
export function updateQuestion(dc: DataConnect): MutationPromise<UpdateQuestionData, undefined>;

interface DeleteQuestionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteQuestionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteQuestionData, undefined>;
  operationName: string;
}
export const deleteQuestionRef: DeleteQuestionRef;

export function deleteQuestion(): MutationPromise<DeleteQuestionData, undefined>;
export function deleteQuestion(dc: DataConnect): MutationPromise<DeleteQuestionData, undefined>;

interface GetQuestionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetQuestionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetQuestionData, undefined>;
  operationName: string;
}
export const getQuestionRef: GetQuestionRef;

export function getQuestion(options?: ExecuteQueryOptions): QueryPromise<GetQuestionData, undefined>;
export function getQuestion(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetQuestionData, undefined>;

interface ListQuestionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListQuestionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListQuestionsData, undefined>;
  operationName: string;
}
export const listQuestionsRef: ListQuestionsRef;

export function listQuestions(options?: ExecuteQueryOptions): QueryPromise<ListQuestionsData, undefined>;
export function listQuestions(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListQuestionsData, undefined>;

interface CreateQuizSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateQuizSessionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateQuizSessionData, undefined>;
  operationName: string;
}
export const createQuizSessionRef: CreateQuizSessionRef;

export function createQuizSession(): MutationPromise<CreateQuizSessionData, undefined>;
export function createQuizSession(dc: DataConnect): MutationPromise<CreateQuizSessionData, undefined>;

interface UpdateQuizSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateQuizSessionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateQuizSessionData, undefined>;
  operationName: string;
}
export const updateQuizSessionRef: UpdateQuizSessionRef;

export function updateQuizSession(): MutationPromise<UpdateQuizSessionData, undefined>;
export function updateQuizSession(dc: DataConnect): MutationPromise<UpdateQuizSessionData, undefined>;

interface DeleteQuizSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteQuizSessionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteQuizSessionData, undefined>;
  operationName: string;
}
export const deleteQuizSessionRef: DeleteQuizSessionRef;

export function deleteQuizSession(): MutationPromise<DeleteQuizSessionData, undefined>;
export function deleteQuizSession(dc: DataConnect): MutationPromise<DeleteQuizSessionData, undefined>;

interface GetQuizSessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetQuizSessionData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetQuizSessionData, undefined>;
  operationName: string;
}
export const getQuizSessionRef: GetQuizSessionRef;

export function getQuizSession(options?: ExecuteQueryOptions): QueryPromise<GetQuizSessionData, undefined>;
export function getQuizSession(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetQuizSessionData, undefined>;

interface ListMySessionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySessionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMySessionsData, undefined>;
  operationName: string;
}
export const listMySessionsRef: ListMySessionsRef;

export function listMySessions(options?: ExecuteQueryOptions): QueryPromise<ListMySessionsData, undefined>;
export function listMySessions(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMySessionsData, undefined>;

interface CreateUserAnswerRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserAnswerData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserAnswerData, undefined>;
  operationName: string;
}
export const createUserAnswerRef: CreateUserAnswerRef;

export function createUserAnswer(): MutationPromise<CreateUserAnswerData, undefined>;
export function createUserAnswer(dc: DataConnect): MutationPromise<CreateUserAnswerData, undefined>;

interface UpdateUserAnswerRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateUserAnswerData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateUserAnswerData, undefined>;
  operationName: string;
}
export const updateUserAnswerRef: UpdateUserAnswerRef;

export function updateUserAnswer(): MutationPromise<UpdateUserAnswerData, undefined>;
export function updateUserAnswer(dc: DataConnect): MutationPromise<UpdateUserAnswerData, undefined>;

interface DeleteUserAnswerRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserAnswerData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserAnswerData, undefined>;
  operationName: string;
}
export const deleteUserAnswerRef: DeleteUserAnswerRef;

export function deleteUserAnswer(): MutationPromise<DeleteUserAnswerData, undefined>;
export function deleteUserAnswer(dc: DataConnect): MutationPromise<DeleteUserAnswerData, undefined>;

interface GetUserAnswerRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserAnswerData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserAnswerData, undefined>;
  operationName: string;
}
export const getUserAnswerRef: GetUserAnswerRef;

export function getUserAnswer(options?: ExecuteQueryOptions): QueryPromise<GetUserAnswerData, undefined>;
export function getUserAnswer(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserAnswerData, undefined>;

interface ListUserAnswersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUserAnswersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUserAnswersData, undefined>;
  operationName: string;
}
export const listUserAnswersRef: ListUserAnswersRef;

export function listUserAnswers(options?: ExecuteQueryOptions): QueryPromise<ListUserAnswersData, undefined>;
export function listUserAnswers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUserAnswersData, undefined>;

interface CreateBookmarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateBookmarkData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateBookmarkData, undefined>;
  operationName: string;
}
export const createBookmarkRef: CreateBookmarkRef;

export function createBookmark(): MutationPromise<CreateBookmarkData, undefined>;
export function createBookmark(dc: DataConnect): MutationPromise<CreateBookmarkData, undefined>;

interface DeleteBookmarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteBookmarkData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteBookmarkData, undefined>;
  operationName: string;
}
export const deleteBookmarkRef: DeleteBookmarkRef;

export function deleteBookmark(): MutationPromise<DeleteBookmarkData, undefined>;
export function deleteBookmark(dc: DataConnect): MutationPromise<DeleteBookmarkData, undefined>;

interface GetBookmarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetBookmarkData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetBookmarkData, undefined>;
  operationName: string;
}
export const getBookmarkRef: GetBookmarkRef;

export function getBookmark(options?: ExecuteQueryOptions): QueryPromise<GetBookmarkData, undefined>;
export function getBookmark(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetBookmarkData, undefined>;

interface ListMyBookmarksRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyBookmarksData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyBookmarksData, undefined>;
  operationName: string;
}
export const listMyBookmarksRef: ListMyBookmarksRef;

export function listMyBookmarks(options?: ExecuteQueryOptions): QueryPromise<ListMyBookmarksData, undefined>;
export function listMyBookmarks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyBookmarksData, undefined>;

