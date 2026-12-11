# C++20 Compiler Setup (Windows)

`g++` is not currently installed on this machine. Follow either option below to install it, then use `cpp/run.ps1` to compile and run your C++ files in one command.

---

## Option 1: WinLibs via `winget` (Recommended — Fastest)

Open PowerShell and run:

```powershell
winget install -e --id BrechtSanders.WinLibs.POSIX.UCRT
```

After installation finishes:
1. **Close and reopen** your terminal / IDE so the updated `PATH` takes effect.
2. Verify `g++` is available:
   ```powershell
   g++ --version
   ```

---

## Option 2: MSYS2 (Alternative)

If you prefer MSYS2 (handy if you also want `gdb`, `cmake`, or extra C++ libraries):
1. Install MSYS2:
   ```powershell
   winget install -e --id MSYS2.MSYS2
   ```
2. Open the **MSYS2 UCRT64** terminal and run:
   ```bash
   pacman -Syu
   pacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain
   ```
3. Add `C:\msys64\ucrt64\bin` to your Windows User `PATH` environment variable, then restart PowerShell and check `g++ --version`.

---

## Running C++ Files with `cpp/run.ps1`

Once `g++` is installed, run any `.cpp` file from `d:\Becoming Master`:

```powershell
.\cpp\run.ps1 -File .\cpp\01-basics\day01_hello.cpp
```

### Using an Input File (Great for Codeforces)
Create an `input.txt` in the same folder as your `.cpp` file (or pass `-InputFile` explicitly):

```powershell
# Automatically picks up input.txt in the same folder if it exists
.\cpp\run.ps1 -File .\cpp\codeforces\4A.cpp

# Or specify a custom input file
.\cpp\run.ps1 -File .\cpp\codeforces\4A.cpp -InputFile .\cpp\codeforces\sample.txt
```

The script compiles with `-std=c++20 -O2 -Wall -Wextra -DLOCAL`, runs the compiled `.exe`, and prints the execution time in milliseconds.
