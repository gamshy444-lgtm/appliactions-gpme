import subprocess, sys
d, out = sys.argv[1], sys.argv[2]; ts = sys.argv[3:]
args = []; [args.extend(['-i', f'{d}/out/q_{float(t):g}.jpg']) for t in ts]; n = len(ts)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args, '-filter_complex', ''.join(f'[{i}]scale=270:-1[v{i}];' for i in range(n)) + ''.join(f'[v{i}]' for i in range(n)) + f'xstack=inputs={n}:layout=' + '|'.join(f'{(i%7)*270}_{(i//7)*480}' for i in range(n)) + ':fill=black', out])
