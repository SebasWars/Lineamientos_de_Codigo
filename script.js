let pronounList = ["the", "our"];
let adjList = ["great", "big"];
let nounList = ["jogger", "racoon"];

const _combination = (adjectives, pronouns) => {
  const result = adjectives.reduce((state, adjective) => {
    const combinate = pronouns.map((pronoun) => `${pronoun}${adjective}`);
    return [...state, ...combinate];
  }, []);
  return result;
};

const _addPrefixCom = (arr) => {
  return arr.map((item) => `${item}.com`);
};

const _printResult = (arr) => {
  return arr.map((listItem) => console.log(listItem));
};

const main = () => {
  const firtsCombination = _combination(adjList, pronounList);
  const secondCombination = _combination(nounList, firtsCombination);
  const finalResult = _addPrefixCom(secondCombination);
  _printResult(finalResult);
};

main();
