This idea has to do with data processing. 
The pitch talk" you have noisy price data and you want to smooth it out to see an trend. Every smoother does the same thing, it takes and average over a given window - the thing is you can only average over the past. Thus smoothed line is not where the price is. Want it smoother you increase the time window and the price lags behind even more

Thus in the 30's and 40's they came up with "given how much smoothing you want there is a min amount of lag you have to expect" The formula asks how much jitter you want surpressed and the formula tells you the smallest amount of delay

Thus we can claim that there are no such thing as pure filters. It is impossible to surpress frequencies without some sort of delay. Since there is a minimum then we know that some filters might lag behind that and that would be pure waste

This would lead into my project being split into two

Reading - Learn why this is true and be able to explain it. 

Application - Take actual smoothers then compute the minimum lag and then measure the actual lag and report back

"I'm studying the exact tradeoff between smoothing and delay that's forced on any filter restricted to past data, and measuring where standard trading filters sit against that bound."