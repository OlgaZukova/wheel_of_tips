
export default async (request, context) => {
  try {
    const response = await fetch(
      "https://bored-api.appbrewery.com/random"
    );

    if (!response.ok) {
      throw new Error(`API status: ${response.status}`);
    }

    const data = await response.json();

    return Response.json({
      activity: data.activity
    });

  } catch (error) {
    console.error("Function error:", error);

    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
};

