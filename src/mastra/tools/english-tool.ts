import { z } from 'zod';
import { createTool } from '@mastra/core/tools';

// 购物场景英语口语生成工具
export const shoppingEnglishTool = createTool({
  id: 'shopping-english',
  description: '生成购物场景的英语口语对话',
  inputSchema: z.object({
    itemType: z.string().describe('购买的物品类型，如：clothes, shoes, electronics'),
    situation: z.string().describe('具体情况，如：询价、试穿、退换货'),
  }),
  execute: async ({ context }) => {
    const { itemType, situation } = context;
    const scenarios: Record<'询价' | '试穿' | '退换货', string[]> = {
      询价: [
        `I'd like to know the price of this ${itemType}.`,
        `How much does this ${itemType} cost?`,
        `Is this ${itemType} on sale?`,
        `Could you tell me the price for this ${itemType}?`
      ],
      试穿: [
        `I'd like to try on this ${itemType}.`,
        `Can I try this ${itemType} in a different size?`,
        `Where's the fitting room for trying this ${itemType}?`,
        `Do you have this ${itemType} in medium size?`
      ],
      退换货: [
        `I'd like to return this ${itemType}.`,
        `Can I exchange this ${itemType} for a different one?`,
        `I have a receipt for this ${itemType}.`,
        `This ${itemType} doesn't fit me properly.`
      ]
    };

    const sentences = scenarios[situation as keyof typeof scenarios] || scenarios['询价'];
    return {
      scenario: '购物场景',
      situation,
      itemType,
      sentences: sentences.slice(0, 3),
      pronunciationTips: [
        'How much → [haʊ mʌsɪz] (连读)',
        'try on → [traɪ ɒn] (重音在on)',
        'return → [rɪ tɜːn] (注意r音)'
      ]
    };
  },
});

// 观光场景英语口语生成工具
export const sightseeingEnglishTool = createTool({
  id: 'sightseeing-english',
  description: '生成观光场景的英语口语对话',
  inputSchema: z.object({
    landmark: z.string().describe('地标名称，如：Eiffel Tower, Times Square'),
    activity: z.string().describe('活动类型，如：问路、购票、景点咨询'),
  }),
  execute: async ({ context }) => {
    const { landmark, activity } = context;
    const scenarios: Record<'问路' | '购票' | '景点咨询', string[]> = {
      问路: [
        `I'm looking for the ${landmark}.`,
        `How can I get to the ${landmark}?`,
        `Is the ${landmark} near here?`,
        `I need directions to the ${landmark}.`
      ],
      购票: [
        `I'd like to buy tickets for the ${landmark}.`,
        `How much are the tickets to the ${landmark}?`,
        `Are there any discounts for the ${landmark}?`,
        `I want two adult tickets for the ${landmark}.`
      ],
      景点咨询: [
        `I'd like to know more about the ${landmark}.`,
        `What time does the ${landmark} open?`,
        `How long does it take to visit the ${landmark}?`,
        `Is photography allowed at the ${landmark}?`
      ]
    };

    const sentences = scenarios[activity as keyof typeof scenarios] || scenarios['问路'];
    return {
      scenario: '观光场景',
      activity,
      landmark,
      sentences: sentences.slice(0, 3),
      pronunciationTips: [
        'looking for → [lʊkɪŋ fər] (弱读for)',
        'to the → [təðə] (弱读)',
        'How much → [haʊ mʌʧ] (连读)'
      ]
    };
  },
});

// 点餐场景英语口语生成工具
export const orderingEnglishTool = createTool({
  id: 'ordering-english',
  description: '生成点餐场景的英语口语对话',
  inputSchema: z.object({
    foodType: z.string().describe('食物类型，如：pizza, burger, coffee'),
    action: z.string().describe('行动类型，如：下单、忌口、买单'),
  }),
  execute: async ({ context }) => {
    const { foodType, action } = context;
    type ActionType = '下单' | '忌口' | '买单';
    const scenarios: Record<ActionType, string[]> = {
      下单: [
        `I'd like to order a ${foodType}, please.`,
        `Can I have a ${foodType} with extra sauce?`,
        `I'll take the ${foodType} combo meal.`,
        `Could I get a ${foodType} to go?`
      ],
      忌口: [
        `I'm allergic to nuts in this ${foodType}.`,
        `Does this ${foodType} contain any dairy?`,
        `I can't eat spicy ${foodType}.`,
        `I'd like the ${foodType} without onions.`
      ],
      买单: [
        `I'd like the check for the ${foodType}, please.`,
        `Can I pay for the ${foodType} by card?`,
        `How much is the total for the ${foodType}?`,
        `I'll pay cash for the ${foodType}.`
      ]
    };

    const sentences = scenarios[(action as ActionType)] || scenarios['下单'];
    return {
      scenario: '点餐场景',
      action,
      foodType,
      sentences: sentences.slice(0, 3),
      pronunciationTips: [
        'I\'d like → [aɪd laɪk] (缩读)',
        'to order → [tu ɔːrdər] (to弱读)',
        'please ↑ (升调表示礼貌)'
      ]
    };
  },
});

// 问路场景英语口语生成工具
export const directionsEnglishTool = createTool({
  id: 'directions-english', 
  description: '生成问路场景的英语口语对话',
  inputSchema: z.object({
    destination: z.string().describe('目的地，如：subway station, hotel, restaurant'),
    transportMode: z.string().describe('交通方式，如：walking, bus, taxi'),
  }),
  execute: async ({ context }) => {
    const { destination, transportMode } = context;
    type TransportMode = 'walking' | 'bus' | 'taxi';
    const scenarios: Record<TransportMode, string[]> = {
      walking: [
        `I'm looking for the nearest ${destination}.`,
        `How can I walk to the ${destination}?`,
        `Is the ${destination} within walking distance?`,
        `Could you point me toward the ${destination}?`
      ],
      bus: [
        `I need to get to the ${destination} by bus.`,
        `Which bus goes to the ${destination}?`,
        `Where's the bus stop for the ${destination}?`,
        `How long does the bus take to the ${destination}?`
      ],
      taxi: [
        `I need a taxi to the ${destination}.`,
        `How much would a taxi cost to the ${destination}?`,
        `Could you call a taxi to the ${destination}?`,
        `Is it easy to get a taxi to the ${destination}?`
      ]
    };

    const mode = (transportMode as TransportMode) in scenarios ? (transportMode as TransportMode) : 'walking';
    const sentences = scenarios[mode];
    return {
      scenario: '问路场景',
      transportMode,
      destination,
      sentences: sentences.slice(0, 3),
      pronunciationTips: [
        'I\'m looking → [aɪm lʊkɪŋ] (缩读)',
        'to the → [təðə] (弱读)', 
        'nearest → [nɪərɪst] (注意r音)'
      ]
    };
  },
});

// 综合英语口语场景工具
export const englishScenarioTool = createTool({
  id: 'english-scenario',
  description: '根据用户选择的生活场景生成英语口语对话',
  inputSchema: z.object({
    scenario: z.enum(['购物', '观光', '点餐', '问路']).describe('生活场景类型'),
    context: z.string().describe('具体上下文信息，如商品类型、地点、食物等'),
    specificSituation: z.string().describe('具体情况，如询价、问路、下单等'),
  }),
  execute: async ({ context: toolContext }) => {
    const { scenario, context: contextInfo, specificSituation } = toolContext;
    type ScenarioType = '购物' | '观光' | '点餐' | '问路';
    
    interface ScenarioData {
      icon: string;
      examples: string[];
      keyWords: string[];
    }
    
    const scenarioData: Record<ScenarioType, ScenarioData> = {
      购物: {
        icon: '🛍️',
        examples: ['询价', '试穿', '退换货'],
        keyWords: ['price', 'size', 'return', 'exchange']
      },
      观光: {
        icon: '🗼',
        examples: ['问路', '购票', '景点咨询'],
        keyWords: ['directions', 'tickets', 'opening hours', 'location']
      },
      点餐: {
        icon: '🍽️',
        examples: ['下单', '忌口', '买单'],
        keyWords: ['order', 'allergic', 'check', 'bill']
      },
      问路: {
        icon: '🗺️',
        examples: ['方向', '交通', '距离'],
        keyWords: ['directions', 'bus', 'taxi', 'walking']
      }
    };

    const currentScenario = scenarioData[scenario];
    
    // 根据场景生成相应的句子
    let sentences: string[] = [];
    let pronunciationTips: string[] = [];

    switch (scenario) {
      case '购物':
        sentences = [
          `I'm interested in buying ${contextInfo}.`,
          `How much does this ${contextInfo} cost?`,
          `Can I try this ${contextInfo} on?`,
          `I'd like to return this ${contextInfo}.`
        ];
        pronunciationTips = [
          'interested → [ɪntrəstɪd] (快速连读)',
          'How much → [haʊ mʌʧ] (连读)',
          'try on → [traɪ ɒn] (重音在on)'
        ];
        break;
        
      case '观光':
        sentences = [
          `I'm planning to visit ${contextInfo}.`,
          `How do I get to ${contextInfo}?`,
          `What time does ${contextInfo} open?`,
          `Is ${contextInfo} worth visiting?`
        ];
        pronunciationTips = [
          'planning to → [plænɪŋ tə] (to弱读)',
          'get to → [get tə] (to弱读)',
          'worth → [wɜːrθ] (注意th音)'
        ];
        break;
        
      case '点餐':
        sentences = [
          `I'd like to order ${contextInfo}.`,
          `Does this ${contextInfo} contain nuts?`,
          `Can I have the ${contextInfo} without spice?`,
          `I'll pay for the ${contextInfo} by card.`
        ];
        pronunciationTips = [
          'I\'d like → [aɪd laɪk] (缩读)',
          'contain → [kən teɪn] (弱读con)',
          'without → [wɪ ðaʊt] (注意th音)'
        ];
        break;
        
      case '问路':
        sentences = [
          `I'm looking for ${contextInfo}.`,
          `How far is ${contextInfo} from here?`,
          `Which way to ${contextInfo}?`,
          `Is ${contextInfo} nearby?`
        ];
        pronunciationTips = [
          'I\'m looking → [aɪm lʊkɪŋ] (缩读)',
          'far is → [fɑːrɪz] (连读)',
          'Which way → [wɪʧ weɪ] (连读)'
        ];
        break;
    }

    return {
      scenario: `${currentScenario.icon} ${scenario}场景`,
      context: contextInfo,
      specificSituation,
      sentences: sentences.slice(0, 3),
      pronunciationTips,
      alternativeWords: currentScenario.keyWords,
      examples: currentScenario.examples
    };
  },
});
