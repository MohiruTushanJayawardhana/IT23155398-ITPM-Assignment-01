const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 3000 // Increased from 2000 to 3000ms for better test isolation
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

//Pos_Fun
const TEST_DATA = {
  positive: [
    
    {
      tcId: 'Pos_Fun_001',
      name: 'Simple present tense statement',
      input: 'mama dhinapathaa nuvara yanavaa.',
      expected: 'මම දිනපතා නුවර යනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'Simple food request',
      input: 'mata kanna monava hari dhenna puluvandha?',
      expected: 'මට කන්න මොනව හරි දෙන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_003',
      name: 'Polite Command Sentence',
      input: 'karuNaakara adhama vaedee avasan karanna.',
      expected: 'කරුණාකර අදම වැඩේ අවසන් කරන්න.',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    
    {
      tcId: 'Pos_Fun_004',
      name: 'Two Activities Connected',
      input: 'mama athana thiyana kadeeta gihin kaema kannam.',
      expected: 'මම අතන තියන කඩේට ගිහින් කැම කන්නම්.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'Weather Condition Compound',
      input: 'adha hodhatama vaessoth mama SLIIT ekata en naee.',
      expected: 'අද හොදටම වැස්සොත් මම SLIIT එකට එන් නෑ.',
      category: 'Mixed Singlish + English',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    
    {
      tcId: 'Pos_Fun_006',
      name: 'Conditional complex sentence',
      input: 'oyaa adha naendhalage gedhara yanavanam maavath ekka yanna puluvandha?',
      expected: 'ඔයා අද නැන්දලගෙ ගෙදර යනවනම් මාවත් එක්ක යන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    
    {
      tcId: 'Pos_Fun_007',
      name: 'Simple question about age',
      input: 'oyaa mona avrudhdhedha ipadhunee? 1999 needha?',
      expected: 'ඔයා මොන අව්‍රුද්දෙද ඉපදුනේ? 1999 නේද?',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_008',
      name: 'Question about date',
      input: 'nimal kavadhdha aaye campus ekata enne? senasuraadhadha?',
      expected: 'නිමල් කවද්ද ආයෙ campus එකට එන්නෙ? සෙනසුරාදද?',
      category: 'Mixed Singlish + English',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Direct Command',
      input: 'oyaata me raekiyaava karanna baeridha? baeri nam gedhara inna.',
      expected: 'ඔයාට මෙ රැකියාව කරන්න බැරිද? බැරි නම් ගෙදර ඉන්න.',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
   {
      tcId: 'Pos_Fun_010',
      name: 'Polite Command',
      input: 'karuNaakara library ekata gihin ITPM Module ekata adhaala languages tika igena ganna.',
      expected: 'කරුණාකර library එකට ගිහින් ITPM Module එකට අදාල languages ටික ඉගෙන ගන්න.',
      category: 'Greeting / request / response',
      grammar: 'Mixed Singlish + English',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_011',
      name: 'Past Tense Action',
      input: 'mama iiye gedhara yanakota pasan ehema apee gedhara aevith hitiya.',
      expected: 'මම ඊයෙ ගෙදර යනකොට පසන් එහෙම අපේ ගෙදර ඇවිත් හිටිය.',
      category: 'Daily language usage',
      grammar: 'Present tense / Past tense / Future tense',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_012',
      name: 'Future plan',
      input: 'mama labana maase USA valata yanna balaporoththuven innava. ee vagema Canada valatath yanna inne.',
      expected: 'මම ලබන මාසෙ USA වලට යන්න බලපොරොත්තුවෙන් ඉන්නව. ඒ වගෙම Canada වලටත් යන්න ඉන්නේ.',
      category: 'Daily language usage',
      grammar: 'Present tense / Past tense / Future tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_013',
      name: 'Greating',
      input: 'suBha udhaeesanak! obata adha dhinaya sathutin, sauKYAyen saha saarThakava gatha veevaa!!!',
      expected: 'සුභ උදෑසනක්! ඔබට අද දිනය සතුටින්, සෞඛ්‍යයෙන් සහ සාර්ථකව ගත වේවා!!!',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_014',
      name: 'Imperative instruction',
      input: 'edhinadhaa vaeda edhinadhaama ivara karanna. ethakota leesiyi.',
      expected: 'එදිනදා වැඩ එදිනදාම ඉවර කරන්න. එතකොට ලේසියි.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_015',
      name: 'Negative statement',
      input: 'oyaa monava kiivath mama eeka karan naee puLuvan dheyak karanna..',
      expected: 'ඔයා මොනව කීවත් මම ඒක කරන් නෑ පුළුවන් දෙයක් කරන්න..',
      category: 'Daily language usage',
      grammar: 'Negation (negative form) ',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_016',
      name: 'Plural Pronoun Usage',
      input: 'api heta Trip ekak yanna dhaa gaththa. oyaala mokadha karannee? enavadha ? naedhdha?',
      expected: 'අපි හෙට Trip එකක් යන්න දා ගත්ත. ඔයාල මොකද කරන්නේ? එනවද ? නැද්ද?',
      category: 'Pronoun variation (I/you/we/they)',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_017',
      name: 'Mixed language with brand',
      input: 'adha Rep Group ekee WhatsApp Message ekak ekak dhaala thibba, ITPM Teams Meeting eka Cancel kiyala.',
      expected: 'අද Rep Group එකේ WhatsApp Message එකක් එකක් දාල තිබ්බ, ITPM Teams Meeting එක Cancel කියල.',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_018',
      name: 'Place Name Preservation',
      input: 'oya heta warakapola yanava kiiva needha? 17 bas ekeedha yannee paanadhura - nuvara?',
      expected: 'ඔය හෙට warakapola යනව කීව නේද? 17 බස් එකේද යන්නේ පානදුර - නුවර?',
      category: 'Names / places / common English words',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_019',
      name: 'Repeated Emphasis',
      input: 'hari hari api dhaenatamath ee gaena kaThaa karala thiyenne. oyaata karanna thiyenne podi vaedak. tika tika karanna patan ganna aa.',
      expected: 'හරි හරි අපි දැනටමත් ඒ ගැන කථා කරල තියෙන්නෙ. ඔයාට කරන්න තියෙන්නෙ පොඩි වැඩක්. ටික ටික කරන්න පටන් ගන්න ආ.',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
   {
      tcId: 'Pos_Fun_020',
      name: 'Question with object',
      input: 'oyaa ee Photo eka baeluvadha? lassana kellak aa.',
      expected: 'ඔයා ඒ Photo එක බැලුවද? ලස්සන කෙල්ලක් ආ.',
      category: 'Mixed Singlish + English',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_021',
      name: 'Time reference sentence',
      input: 'mama heta 7.35 AM ta enava. laeesthi velaa inna.',
      expected: 'මම හෙට 7.35 AM ට එනව. ලෑස්ති වෙලා ඉන්න.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
   {
      tcId: 'Pos_Fun_022',
      name: 'Currency mention',
      input: 'mata heta vedhdhi Rs. 1000 oona. oyaa gaava Rs. 1000 ganna thiyenavadha?',
      expected: 'මට හෙට වෙද්දි Rs. 1000 ඕන. ඔයා ගාව Rs. 1000 ගන්න තියෙනවද?',
      category: 'Punctuation / numbers',
      grammar: 'Interrogative (question) ',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_023',
      name: 'Daily Description',
      input: 'mama adha udhee gamee giyaa passee yaaluvoo ekka Cricket gaehuvaa.',
      expected: 'මම අද උදේ ගමේ ගියා පස්සේ යාලුවෝ එක්ක Cricket ගැහුවා.',
      category: 'Daily language usage',
      grammar: 'Present tense / Past tense / Future tense',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_024',
      name: 'Sinhala Essay',
      input: 'nidhahasee maaDhYA haesiriimata ayithiya laebiima yanu adhahas thorathuru samaajayata kiriimata laebena ayithiyaki. eesee viviDha thorathuru sampradhaayika yugaya dha samaajaya vetha yomu karamin maaDhYAvala balapaeema athishaya pramaaNayak gena ee samaaja matha dha mee karuNu harahaa vadaa gaeBAuru balapaeemak aethiva aetha. adhahas prakaasha kiriima minis jiivitha haedagaesviimee praDhaanama karuNa lesa saelakee. ebaevin viviDha kirim haa puLul adhahas mee nidhahasa maGAin paLigatha viya haeki athara e maGAin samaajayehi dheeshapaalana mattamin dha balapaa gatha haeki ya.',
      expected: 'නිදහසේ මාධ්‍ය හැසිරීමට අයිතිය ලැබීම යනු අදහස් තොරතුරු සමාජයට කිරීමට ලැබෙන අයිතියකි. ඒසේ විවිධ තොරතුරු සම්ප්‍රදායික යුගය ද සමාජය වෙත යොමු කරමින් මාධ්‍යවල බලපෑම අතිශය ප්‍රමාණයක් ගෙන ඒ සමාජ මත ද මේ කරුණු හරහා වඩා ගැඹෞරු බලපෑමක් ඇතිව ඇත. අදහස් ප්‍රකාශ කිරීම මිනිස් ජීවිත හැඩගැස්වීමේ ප්‍රධානම කරුණ ලෙස සැලකේ. එබැවින් විවිධ කිරිම් හා පුළුල් අදහස් මේ නිදහස මඟෛන් පළිගත විය හැකි අතර එ මඟෛන් සමාජයෙහි දේශපාලන මට්ටමින් ද බලපා ගත හැකි ය.',
      category: 'Word combination / phrase pattern',
      grammar: 'Complex sentence',
      length: 'L'
    }
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Missing word spacing',
      input: 'nimalhetagedharayanavakivadha?',
      expected: 'නිමල් හෙට ගෙදර යනව කිවද?',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Mixed spacing issues',
      input: 'mohiru   heta   gedhara   yanne   kohomadha? Bus Ekedha  naththam Train ekedha?',
      expected: 'මොහිරු හෙට ගෙදර යන්නෙ කොහොමද? Bus එකෙද නැත්තම් Train එකෙද?',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Joined compound words',
      input: 'apihetanimalsahanimalsamagagameyanava.',
      expected: 'අපි හෙට නිමල් සහ අමල් සමග ගමේ යනව.',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Inconsistent capitalization causes issues',
      input: 'HeLLo OyAa HEta SLIIT Ekata Yanavadha?',
      expected: 'හෙලෝ ඔයා හෙට SLIIT එකට යනවද?',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Complex slang may not convert properly',
      input: 'mala Magulai kohomadha meeka eka dhavasin ivara karanne.',
      expected: 'මල මගුලයි කොහොමද මේක එක දවසින් ඉවර කරන්නේ.',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Singlish words which are simillar to existing english words may not get translated',
      input: 'man heta gampaha yanna kiyala hithan inne.',
      expected: 'මන් හෙට ගම්පහ යන්න කියල හිතන් ඉන්නේ.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },

    //Line Break in sentence********
    {
      tcId: 'Neg_Fun_007',
      name: 'Line breaks disrupt word conversion',
      input: `heta
    udheema
    oyaa
    campus
    enavadha?`,
      expected: 'හෙට උදේම ඔයා campus එනවද?',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    //End of Line Break in sentence********
    {
      tcId: 'Neg_Fun_008',
      name: 'Abbreviation in sentence',
      input: 'mata ASAP eeka oonee',
      expected: 'මට ASAP ඒක ඕනෑ',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Question with spacing error',
      input: 'oyaakohedhainnee',
      expected: 'ඔයා කොහෙද ඉන්නේ',
      category: 'Typographical error handling',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Complex slang statement',
      input: 'eyi bro eeka set karala denna',
      expected: 'එයි bro ඒක set කරල දෙන්න',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'S'
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'hasini oya heta paasal yanavaadha?',
    partialInput: 'hasini oya heta paasal yanavaadha?',
    expectedFull: 'හසිනි ඔයා හෙට පාසල් යනවාද?',
    category: 'Usability flow',
    grammar: 'Simple sentence',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    // Clear input field multiple times to ensure it's empty
    await input.click({ clickCount: 3 });
    await input.clear();
    await input.fill(''); // Ensure it's truly empty
    
    // Wait for output to clear (if it exists)
    try {
      await this.page.waitForFunction(
        () => {
          const elements = Array.from(
            document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
          );
          const output = elements.find(el => {
            const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
            return !isInputField;
          });
          return !output || !output.textContent || output.textContent.trim().length === 0;
        },
        { timeout: 3000 } // Increased timeout
      );
    } catch (error) {
      // If output doesn't clear, wait a bit longer and continue
      await this.page.waitForTimeout(CONFIG.timeouts.afterClear + 500);
    }
    // Additional wait to ensure state is reset
    await this.page.waitForTimeout(300);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    // Ensure input field is focused
    await input.focus();
    await this.page.waitForTimeout(100);
    await input.fill(text);
    // Wait to ensure input is fully processed
    // Longer wait for longer inputs
    const waitTime = Math.min(800, Math.max(300, text.length * 15));
    await this.page.waitForTimeout(waitTime);
  }

  async waitForOutput() {
    // Helper function to check for output element - multiple strategies
    const checkForOutput = () => {
      // Strategy 1: Check by class selector
      const elements = Array.from(
        document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
      );
      let output = elements.find(el => {
        const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
        return !isInputField && el.textContent && el.textContent.trim().length > 0;
      });
      
      // Strategy 2: If not found, try finding any div with Sinhala text (contains Sinhala Unicode)
      if (!output) {
        const allDivs = Array.from(document.querySelectorAll('div'));
        output = allDivs.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          if (isInputField) return false;
          const text = el.textContent || '';
          // Check if contains Sinhala characters (Unicode range: 0D80-0DFF)
          const hasSinhala = /[\u0D80-\u0DFF]/.test(text);
          return hasSinhala && text.trim().length > 0;
        });
      }
      
      return output !== undefined;
    };

    // First, wait for output element to appear with content
    // Increased timeout to handle longer translations
    let outputFound = false;
    try {
      await this.page.waitForFunction(checkForOutput, { timeout: 30000 }); // Increased to 30s
      outputFound = true;
    } catch (error) {
      // If initial wait fails, try extended polling approach
      // Increased attempts and check more frequently
      for (let attempt = 0; attempt < 120; attempt++) { // Increased to 120 attempts (36 seconds)
        await this.page.waitForTimeout(300);
        const hasOutput = await this.page.evaluate(checkForOutput);
        if (hasOutput) {
          outputFound = true;
          break;
        }
        // Every 10 attempts, wait a bit longer and trigger a small interaction
        if (attempt > 0 && attempt % 10 === 0) {
          await this.page.waitForTimeout(500);
          // Try clicking on input to trigger any pending updates
          try {
            const input = await this.getInputField();
            await input.click({ clickCount: 1 });
            await this.page.waitForTimeout(200);
          } catch (e) {
            // Ignore errors
          }
        }
      }
    }
    
    if (!outputFound) {
      // Last attempt: wait a bit more and check one more time
      await this.page.waitForTimeout(2000);
      outputFound = await this.page.evaluate(checkForOutput);
      if (!outputFound) {
        throw new Error('Output did not appear after extended wait');
      }
    }
    
    // Wait for output to stabilize (not change for consecutive checks)
    let previousText = '';
    let stableCount = 0;
    const requiredStableChecks = 3; // Must be stable for 3 consecutive checks (600ms)
    
    // Poll to check if output text has stabilized
    for (let i = 0; i < 40; i++) { // Increased from 30 to 40 iterations
      await this.page.waitForTimeout(200);
      
      // Get current output text directly from DOM
      const currentText = await this.page.evaluate(() => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output ? output.textContent.trim() : '';
      });
      
      if (currentText === previousText && currentText.length > 0) {
        stableCount++;
        if (stableCount >= requiredStableChecks) {
          // Output has stabilized
          break;
        }
      } else {
        stableCount = 0;
        previousText = currentText;
      }
    }
  }

  async getOutputText() {
    // Retry getting output text in case element is not ready
    // Use multiple strategies to find output text
    for (let attempt = 0; attempt < 10; attempt++) {
      try {
        // Strategy 1: Use the standard getOutputField method
        const output = await this.getOutputField();
        const text = await output.textContent();
        if (text && text.trim().length > 0) {
          return text.trim();
        }
      } catch (error) {
        // Continue to next strategy
      }
      
      // Strategy 2: Direct DOM evaluation with multiple selectors
      const text = await this.page.evaluate(() => {
        // Try by class selector first
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        let output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        
        if (output) {
          return output.textContent.trim();
        }
        
        // Try finding any div with Sinhala text
        const allDivs = Array.from(document.querySelectorAll('div'));
        output = allDivs.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          if (isInputField) return false;
          const text = el.textContent || '';
          const hasSinhala = /[\u0D80-\u0DFF]/.test(text);
          return hasSinhala && text.trim().length > 0;
        });
        
        return output ? output.textContent.trim() : '';
      });
      
      if (text && text.trim().length > 0) {
        return text.trim();
      }
      
      await this.page.waitForTimeout(300);
    }
    return '';
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    
    // Additional wait to ensure DOM is fully updated
    await this.page.waitForTimeout(500);
    
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const input = await translator.getInputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output to appear and stabilize
      await page.waitForFunction(
        () => {
          const elements = Array.from(
            document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
          );
          const output = elements.find(el => {
            const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
            return !isInputField && el.textContent && el.textContent.trim().length > 0;
          });
          return output !== undefined;
        },
        { timeout: 10000 }
      );
      
      // Wait for partial output to stabilize
      let previousPartialText = '';
      let stableCount = 0;
      for (let i = 0; i < 15; i++) {
        await page.waitForTimeout(200);
        const currentText = await page.evaluate(() => {
          const elements = Array.from(
            document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
          );
          const output = elements.find(el => {
            const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
            return !isInputField && el.textContent && el.textContent.trim().length > 0;
          });
          return output ? output.textContent.trim() : '';
        });
        
        if (currentText === previousPartialText && currentText.length > 0) {
          stableCount++;
          if (stableCount >= 2) break;
        } else {
          stableCount = 0;
          previousPartialText = currentText;
        }
      }
      
      // Verify partial translation appears
      const partialOutputText = await translator.getOutputText();
      expect(partialOutputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      const remainingText = TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length);
      await input.pressSequentially(remainingText, { delay: 150 });
      
      // Wait for full translation to appear and stabilize
      await translator.waitForOutput();
      
      // Additional wait to ensure final translation is complete
      await page.waitForTimeout(500);
      
      // Verify full translation
      const fullOutputText = await translator.getOutputText();
      expect(fullOutputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
