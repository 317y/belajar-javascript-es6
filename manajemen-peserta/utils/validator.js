export class Validator {
    constructor(minScore = 60, maxScore = 100) {
        this.minScore = minScore;
        this.maxScore = maxScore;
    }

    isValidScore(score) {
        return score >= this.minScore && score <= this.maxScore;
    }

    getValidationDetail(score) {
        const isValid = this.isValidScore(score);
        return {
            score,
            isValid,
            minScore: this.minScore,
            maxScore: this.maxScore,
            message: isValid
                ? `Anda Lulus`
                : `Score anda harus antara ${this.minScore} - ${this.maxScore}`,
        };
    }
}
