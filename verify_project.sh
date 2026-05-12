#!/bin/bash
# Verify Agenda Nusantara Project Structure

echo "🔍 Verifying Agenda Nusantara Project Structure..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counter
TOTAL=0
PASSED=0

# Function to check file
check_file() {
  local file=$1
  TOTAL=$((TOTAL + 1))
  
  if [ -f "$file" ]; then
    echo -e "${GREEN}✓${NC} $file"
    PASSED=$((PASSED + 1))
  else
    echo -e "${RED}✗${NC} $file (MISSING)"
  fi
}

# Function to check directory
check_dir() {
  local dir=$1
  TOTAL=$((TOTAL + 1))
  
  if [ -d "$dir" ]; then
    echo -e "${GREEN}✓${NC} $dir/"
    PASSED=$((PASSED + 1))
  else
    echo -e "${RED}✗${NC} $dir/ (MISSING)"
  fi
}

echo "📁 Root Files:"
check_file "App.js"
check_file "app.json"
check_file "package.json"
check_file "babel.config.js"
check_file "jsconfig.json"
check_file ".env"
check_file ".gitignore"
echo ""

echo "📚 Documentation Files:"
check_file "README.md"
check_file "SETUP.md"
check_file "TECHNICAL.md"
check_file "TROUBLESHOOTING.md"
check_file "PROJECT_SUMMARY.md"
echo ""

echo "📁 Directories:"
check_dir "src"
check_dir "src/screens"
check_dir "src/database"
check_dir "src/navigation"
check_dir "src/utils"
check_dir "assets"
echo ""

echo "🖥️  Screen Components:"
check_file "src/screens/LoginScreen.js"
check_file "src/screens/HomeScreen.js"
check_file "src/screens/AddImportantTaskScreen.js"
check_file "src/screens/AddRegularTaskScreen.js"
check_file "src/screens/TaskListScreen.js"
check_file "src/screens/SettingsScreen.js"
echo ""

echo "🗄️  Database Layer:"
check_file "src/database/db.js"
echo ""

echo "🧭 Navigation:"
check_file "src/navigation/RootNavigator.js"
echo ""

echo "🛠️  Utilities:"
check_file "src/utils/helpers.js"
check_file "src/utils/constants.js"
echo ""

echo "═════════════════════════════════════════"
echo "📊 Result: $PASSED/$TOTAL files/directories present"

if [ $PASSED -eq $TOTAL ]; then
  echo -e "${GREEN}✓ Project structure is complete!${NC}"
  exit 0
else
  MISSING=$((TOTAL - PASSED))
  echo -e "${YELLOW}⚠ Missing $MISSING file(s)/director(y/ies)${NC}"
  exit 1
fi
