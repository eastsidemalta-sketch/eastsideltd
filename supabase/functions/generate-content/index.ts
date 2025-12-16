import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, type, targetLanguage } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const languageNames: Record<string, string> = {
      it: 'Italian',
      en: 'English',
      fr: 'French',
      es: 'Spanish'
    };

    const langName = languageNames[targetLanguage] || 'English';

    let systemPrompt = '';
    let userPrompt = '';

    if (type === 'title') {
      systemPrompt = `You are a professional copywriter. Generate a compelling, SEO-friendly page title in ${langName}. Return ONLY the title text, nothing else.`;
      userPrompt = `Create a compelling page title about: ${topic}`;
    } else if (type === 'meta') {
      systemPrompt = `You are an SEO expert. Generate a meta description in ${langName} that is under 160 characters, engaging, and includes relevant keywords. Return ONLY the meta description text, nothing else.`;
      userPrompt = `Create a meta description for a page about: ${topic}`;
    } else if (type === 'content') {
      systemPrompt = `You are a professional content writer. Write engaging, well-structured content in ${langName}. Use proper paragraphs and formatting. Return ONLY the content text, nothing else.`;
      userPrompt = `Write comprehensive content about: ${topic}. Include an introduction, main points, and a conclusion. Make it informative and engaging.`;
    } else {
      throw new Error("Invalid content type");
    }

    console.log(`Generating ${type} content in ${langName} for topic: ${topic}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const generatedContent = data.choices?.[0]?.message?.content || '';

    console.log(`Successfully generated ${type} content`);

    return new Response(JSON.stringify({ content: generatedContent.trim() }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate-content function:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
