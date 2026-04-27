function calculateMatrixSum(matrix) {
   let matrixSum =  matrix.flat(Infinity).reduce((sum, num) => sum + num, 0)
   return matrixSum
}