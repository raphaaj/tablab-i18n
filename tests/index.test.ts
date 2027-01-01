import { Parser, Tab } from 'tablab';
import { localize, localizeEnUs, localizePtBr } from '../src/index';

function getFailedWriteResults() {
  const tab = new Tab();

  const writeResults = new Parser()
    .parseAll('0-1')
    .map((parsedInstruction) => parsedInstruction.writeOnTab(tab));

  // tablab's own messages are in English, so clear them to prove that the localizer sets them.
  writeResults.forEach((writeResult) => (writeResult.failureMessage = null));

  return writeResults;
}

describe.each([
  ['en-US', localize['en-US'], 'String value must be between 1 and 6'],
  ['pt-BR', localize['pt-BR'], 'O valor indicado para a corda deve estar entre 1 e 6'],
  ['localizeEnUs', localizeEnUs, 'String value must be between 1 and 6'],
  ['localizePtBr', localizePtBr, 'O valor indicado para a corda deve estar entre 1 e 6'],
])('[%s]', (_, localizer, expectedFailureMessage) => {
  it('should localize the failed write results of tablab', () => {
    const writeResults = getFailedWriteResults();

    localizer(writeResults);

    expect(writeResults.map((writeResult) => writeResult.failureMessage)).toEqual([
      expectedFailureMessage,
    ]);
  });
});
