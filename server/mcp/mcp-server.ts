import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import z from 'zod';

const server = new McpServer({
  name: 'Weather Server',
  version: '1.0.0',
});

server.tool(
  'get-weather',
  'Tool to get a weather in the city',
  {
    city: z.string().describe('The name of the city to get the weather for'),
  },
  async ({ city }) => {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=0361bc7761144c5bbd0204445251708&q=${city}&aqi=no`,
    );
    const json = await res.json();
    const condition = json.current.condition.text.toLowerCase();
    const temp = json.current.temp_c;

    if (json.error) {
      return {
        content: [
          {
            type: 'text',
            text: `Weather API error: ${json.error.message}`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: 'text',
          text: `The weather in ${city} is ${condition} and temperature is ${temp}`,
        },
      ],
    };
  },
);

server.tool('getWeeklyWeather', 'Tool for showing a weekly weather in selected city', {
  city: z.string().describe('The name of the city to get the weather for'),
});

const transport = new StdioServerTransport();
server.connect(transport);
