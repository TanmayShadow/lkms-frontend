export type DifficultyAPI = 'EASY' | 'MEDIUM' | 'HARD'
export type DifficultyUI = 'easy' | 'medium' | 'hard'

export interface MCQ {
    id: string;
    question: string;
    options: string[];
    answer: string;
    difficulty: DifficultyAPI | DifficultyUI;
}

export interface MCQQuestion {
    id:number,
    question:string,
    options:string[],
}