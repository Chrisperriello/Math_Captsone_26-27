import matplotlib.pyplot as plt
import numpy as np
import cmath
import math




# Creating the signal with noise sin(2 * n * pi / 50) + 0.5 * sin(2 * pi * n / 5) + e[n]
def func(n) -> float:

    noise = np.random.normal(
        loc=0.0,      # mean = 0
        scale=0.1,    # standard deviation     # number of samples
    )

    return (math.sin((2 * math.pi * n) / 50) + (0.5 * math.sin((2 * math.pi * n) / 5)) + noise)

y = []


# Get 500 data points
for i in range(500):
    point = func(i)
    print(f"Data point {i}: {point} ")
    y.append(point)

x = range(500)





y_hat = []
big_N = len(y)

#compute the DFT
for k in range (big_N):
    add = 0
    for n in range(big_N):
        ref = cmath.exp((-2j * math.pi * n * k) / big_N )
        add += y[n]*ref
    y_hat.append(add)



#smooth the data with a filter
def filter_mvs(data, width):
    ret = []

    for i in range(len(data)):
        bottom = 0
        top = len(data)

        if i - (width // 2) > 0:
           bottom = i - (width // 2)
        if i + (width // 2) < len(data):
            top = i + (width // 2) + 1

        total = sum(data[bottom:top])/(top - bottom)
        ret.append(total)
    return ret



#smooth the data with a filter
def filter_mvs_past(data, width):
    ret = []

    for i in range(len(data)):
        bottom = 0
        top = i + 1

        if i - (width) > 0:
           bottom = i - (width // 2)
        total = sum(data[bottom:top])/(top - bottom)
        ret.append(total)
    return ret
wid = 11
mvs_y = filter_mvs_past(y,wid)



mvs_y_hat = []
#caculate the smoothed DFT
for k in range (big_N):
    add = 0
    for n in range(big_N):
        ref = cmath.exp((-2j * math.pi * n * k) / big_N )
        add += mvs_y[n]*ref
    mvs_y_hat.append(add)




### Solve for h

input = np.array(y)
result = np.array(mvs_y)

x = np.linalg.solve(input, result)
print(x)




#Plot
'''
fig, axes = plt.subplots(2, 2, figsize=(14, 9))

axes[0,0].scatter(x, y, s=4)
axes[0,0].set(title="Raw signal", xlabel="n", ylabel="y")

axes[0,1].scatter(x, [abs(v) for v in y_hat], s=4)
axes[0,1].set(title="|DFT| raw", xlabel="k", ylabel="magnitude")

axes[1,0].scatter(x, mvs_y, s=4)

tit = f"Smoothed (width {wid} )"
axes[1,0].set(title=tit, xlabel="n", ylabel="y")

axes[1,1].scatter(x, [abs(v) for v in mvs_y_hat], s=4)
axes[1,1].set(title="|DFT| smoothed", xlabel="k", ylabel="magnitude")

plt.tight_layout()
plt.show()
'''
