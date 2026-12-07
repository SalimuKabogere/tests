export default async function handler (req, res) {
    const { CRON_SECRET, PUMBLE_WEBHOOK_URL } = process.env;

    // check for the variables
    if(!CRON_SECRET || req.headers.authorization !== `Bearer ${CRON_SECRET}`){
        return res.status(401).json({
            success: false,
        });
    }

    if(!PUMBLE_WEBHOOK_URL){
        console.log("PUMBLE_WEBHOOK_URL url not configured");
        return res.status(500).json({
            success: false,
        });
    }

    // request body
    try {
        const date = new Date().toISOString();
        const response = await fetch(PUMBLE_WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                text: `This is posted to random and tests running Hobby cron jobs more than twice a day.This ran at ${date}`,
            }),
            signal: AbortSignal.timeout(15_000),
        });

        if(!response.ok){
            const body = await response.text();
            throw new Error(`Pumble returned ${response.status}: body ${body.slice(0 , 200)}`);
        }
        return res.status(200).json({
            success: true
        });

    } catch (error) {
       console.log(error); 
       return res.status(502).json({
        success: false
       })
    }
}


