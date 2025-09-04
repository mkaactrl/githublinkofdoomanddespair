# start with your inflated script content (just repeat your base until ~30 KB)
script = "FF" * 30_000  # 30 KB of pure chaos

# infinite memory-eating loop
while True:
    x = script * 100_000  # replicate in memory; adjust multiplier for more chaos
